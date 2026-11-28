-module(websocks).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/websocks.gleam").
-export([websocket_key/0, compute_accept/1, has_deflate/1, get_compression_extensions/1, mask/2, create_context/2, with_limits/2, close_context/1, encode_text_frame/3, encode_binary_frame/3, encode_ping_frame/2, encode_pong_frame/2, encode_close_frame/2, push_data/2, next_frame/1, extract_accumulating_frame/1, extract_buffer/1, is_empty_context/1, compress_payload/1]).
-export_type([role/0, compression_extensions/0, compression_context/0, compression/0, flush/0, deflated/0, default/0, limits/0, fragmentation/0, context/0, frame/0, control/0, close_code/0, close_reason/0, fragment_frame/0, decoded_payload/0, decoded_frame/0, decode_error/0, resolve_error/0, process_error/0, decoded/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(
    " <script>\n"
    " const docs = [\n"
    "   {\n"
    "     header: \"Handshake\",\n"
    "     functions: [\n"
    "       \"magic_string\",\n"
    "       \"compute_accept\",\n"
    "       \"has_deflate\",\n"
    "       \"get_compression_extensions\"\n"
    "     ]\n"
    "   },\n"
    "   {\n"
    "     header: \"Masking\",\n"
    "     functions: [\"mask\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"Context\",\n"
    "     functions: [\"create_context\", \"with_limits\", \"close_context\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"Decoding\",\n"
    "     functions: [\"push_data\", \"next_frame\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"Encoding\",\n"
    "     functions: [\n"
    "       \"encode_text_frame\",\n"
    "       \"encode_binary_frame\",\n"
    "       \"encode_ping_frame\",\n"
    "       \"encode_pong_frame\",\n"
    "       \"encode_close_frame\"\n"
    "     ]\n"
    "   }\n"
    " ]\n"
    "\n"
    " const callback = () => {\n"
    "   const list = document.querySelector(\".sidebar > ul:last-of-type\")\n"
    "   const sortedLists = document.createDocumentFragment()\n"
    "   const sortedMembers = document.createDocumentFragment()\n"
    "\n"
    "   for (const section of docs) {\n"
    "     sortedLists.append((() => {\n"
    "       const node = document.createElement(\"h3\")\n"
    "       node.append(section.header)\n"
    "       return node\n"
    "     })())\n"
    "     sortedMembers.append((() => {\n"
    "       const node = document.createElement(\"h2\")\n"
    "       node.append(section.header)\n"
    "       return node\n"
    "     })())\n"
    "\n"
    "     const sortedList = document.createElement(\"ul\")\n"
    "     sortedLists.append(sortedList)\n"
    "\n"
    "     const sortedFunctions = [...section.functions].sort()\n"
    "\n"
    "     for (const funcName of sortedFunctions) {\n"
    "       const href = `#${funcName}`\n"
    "       const member = document.querySelector(\n"
    "         `.member:has(h2 > a[href=\"${href}\"])`\n"
    "       )\n"
    "       const sidebar = list.querySelector(`li:has(a[href=\"${href}\"])`)\n"
    "       sortedList.append(sidebar)\n"
    "       sortedMembers.append(member)\n"
    "     }\n"
    "   }\n"
    "\n"
    "   document.querySelector(\".sidebar\").insertBefore(sortedLists, list)\n"
    "   document\n"
    "     .querySelector(\".module-members:has(#module-values)\")\n"
    "     .insertBefore(\n"
    "       sortedMembers,\n"
    "       document.querySelector(\"#module-values\").nextSibling\n"
    "     )\n"
    " }\n"
    "\n"
    " document.readyState !== \"loading\"\n"
    "   ? callback()\n"
    "   : document.addEventListener(\n"
    "     \"DOMContentLoaded\",\n"
    "     callback,\n"
    "     { once: true }\n"
    "   )\n"
    " </script>\n"
).

-type role() :: client | server.

-type compression_extensions() :: {compression_extensions,
        boolean(),
        gleam@option:option(integer()),
        boolean(),
        gleam@option:option(integer())}.

-type compression_context() :: any().

-type compression() :: disabled |
    {enabled,
        compression_context(),
        integer(),
        compression_context(),
        integer(),
        boolean(),
        boolean()}.

-type flush() :: sync.

-type deflated() :: deflated.

-type default() :: default.

-type limits() :: {limits, integer(), integer()}.

-type fragmentation() :: not_fragmented |
    {fragmenting,
        fun((bitstring()) -> frame()),
        list(bitstring()),
        integer(),
        boolean()}.

-opaque context() :: {context,
        role(),
        limits(),
        compression(),
        bitstring(),
        fragmentation()}.

-type frame() :: {continuation, bitstring()} |
    {text, bitstring()} |
    {binary, bitstring()} |
    {control, control()}.

-type control() :: {ping, bitstring()} |
    {pong, bitstring()} |
    {close, close_reason()}.

-type close_code() :: normal_closure |
    going_away |
    protocol_error |
    unsupported_data |
    invalid_payload_data |
    policy_violation |
    message_too_big |
    mandatory_extension |
    internal_error |
    service_restart |
    try_again_later |
    bad_gateway |
    {application_code, integer()}.

-type close_reason() :: no_close_reason | {close_reason, close_code(), binary()}.

-type fragment_frame() :: {continuation_fragment, bitstring(), boolean()} |
    {text_fragment, bitstring(), boolean()} |
    {binary_fragment, bitstring(), boolean()}.

-type decoded_payload() :: {fragment_payload, fragment_frame()} |
    {control_payload, control()}.

-opaque decoded_frame() :: {complete, fragment_frame()} |
    {incomplete, fragment_frame()} |
    {resolved, frame()}.

-type decode_error() :: invalid_frame |
    {not_enough_data, bitstring()} |
    {frame_too_large, integer(), integer()}.

-type resolve_error() :: not_utf8 |
    orphaned_continuation |
    fragmentation_interrupted |
    concurrent_fragmentation |
    {message_too_large, integer(), integer()} |
    decompression_failed.

-type process_error() :: {decode_failed, decode_error()} |
    {resolve_failed, resolve_error()}.

-type decoded() :: {more_data, context()} | {decoded, frame(), context()}.

-file("src/websocks.gleam", 123).
?DOC(
    " Generates a random WebSocket key for the `Sec-WebSocket-Key` header.\n"
    " Used by clients during the handshake.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " websocks.websocket_key()\n"
    " // => \"dGhlIHNhbXBsZSBub25jZQ==\"\n"
    " ```\n"
).
-spec websocket_key() -> binary().
websocket_key() ->
    _pipe = crypto:strong_rand_bytes(16),
    gleam_stdlib:base64_encode(_pipe, true).

-file("src/websocks.gleam", 138).
?DOC(
    " Computes the value of the `Sec-WebSocket-Accept` header during the handshake.\n"
    " Requires `Sec-WebSocket-Key` header value to be present.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " websocks.compute_accept(\"dGhlIHNhbXBsZSBub25jZQ==\")\n"
    " // => \"s3pPLMBiTxaQ9kYGzzhZRbK+xOo=\"\n"
    " ```\n"
).
-spec compute_accept(binary()) -> binary().
compute_accept(Key) ->
    _pipe = gleam@string:append(
        Key,
        <<"258EAFA5-E914-47DA-95CA-C5AB0DC85B11"/utf8>>
    ),
    _pipe@1 = gleam_stdlib:identity(_pipe),
    _pipe@2 = gleam@crypto:hash(sha1, _pipe@1),
    gleam_stdlib:base64_encode(_pipe@2, true).

-file("src/websocks.gleam", 150).
?DOC(
    " Splits a `Sec-WebSocket-Extensions` header value into its tokens. Offers are\n"
    " separated by commas and parameters by semicolons, and either may be padded\n"
    " with whitespace, which is why splitting the header belongs here rather than in\n"
    " the caller.\n"
).
-spec extension_tokens(binary()) -> list(binary()).
extension_tokens(Header) ->
    _pipe = Header,
    _pipe@1 = gleam@string:replace(_pipe, <<","/utf8>>, <<";"/utf8>>),
    _pipe@2 = gleam@string:split(_pipe@1, <<";"/utf8>>),
    gleam@list:filter_map(
        _pipe@2,
        fun(Token) -> case gleam@string:trim(Token) of
                <<""/utf8>> ->
                    {error, nil};

                Token@1 ->
                    {ok, string:lowercase(Token@1)}
            end end
    ).

-file("src/websocks.gleam", 177).
?DOC(
    " Checks whether a `Sec-WebSocket-Extensions` header value offers\n"
    " `permessage-deflate`.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " let header =\n"
    "   request.get_header(req, \"sec-websocket-extensions\")\n"
    "   |> result.unwrap(\"\")\n"
    " // => \"permessage-deflate; client_no_context_takeover\"\n"
    "\n"
    " websocks.has_deflate(header)\n"
    " // => True\n"
    " ```\n"
).
-spec has_deflate(binary()) -> boolean().
has_deflate(Header) ->
    _pipe = extension_tokens(Header),
    gleam@list:contains(_pipe, <<"permessage-deflate"/utf8>>).

-file("src/websocks.gleam", 244).
?DOC(
    " Parses compression extension parameters out of a `Sec-WebSocket-Extensions`\n"
    " header value. Extracts context takeover settings as well as window bits.\n"
    "\n"
    " Note that a header offering several alternatives is read as one set of\n"
    " parameters rather than as competing offers to choose between.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " let header =\n"
    "   \"permessage-deflate; client_no_context_takeover; client_max_window_bits=15\"\n"
    "\n"
    " websocks.get_compression_extensions(header)\n"
    " // => CompressionExtensions(\n"
    " //      client_no_context_takeover: True,\n"
    " //      client_max_window_bits: Some(15),\n"
    " //      server_no_context_takeover: False,\n"
    " //      server_max_window_bits: None,\n"
    " //    )\n"
    " ```\n"
).
-spec get_compression_extensions(binary()) -> compression_extensions().
get_compression_extensions(Header) ->
    gleam@list:fold(
        extension_tokens(Header),
        {compression_extensions, false, none, false, none},
        fun(Acc, Token) -> case Token of
                <<"client_no_context_takeover"/utf8>> ->
                    {compression_extensions,
                        true,
                        erlang:element(3, Acc),
                        erlang:element(4, Acc),
                        erlang:element(5, Acc)};

                <<"client_max_window_bits="/utf8, Bits/binary>> ->
                    Client_max_window_bits = gleam@option:from_result(
                        gleam_stdlib:parse_int(Bits)
                    ),
                    {compression_extensions,
                        erlang:element(2, Acc),
                        Client_max_window_bits,
                        erlang:element(4, Acc),
                        erlang:element(5, Acc)};

                <<"server_no_context_takeover"/utf8>> ->
                    {compression_extensions,
                        erlang:element(2, Acc),
                        erlang:element(3, Acc),
                        true,
                        erlang:element(5, Acc)};

                <<"server_max_window_bits="/utf8, Bits@1/binary>> ->
                    Server_max_window_bits = gleam@option:from_result(
                        gleam_stdlib:parse_int(Bits@1)
                    ),
                    {compression_extensions,
                        erlang:element(2, Acc),
                        erlang:element(3, Acc),
                        erlang:element(4, Acc),
                        Server_max_window_bits};

                _ ->
                    Acc
            end end
    ).

-file("src/websocks.gleam", 293).
-spec repeat_mask(bitstring(), integer()) -> bitstring().
repeat_mask(Mask, Payload_length) ->
    case erlang:byte_size(Mask) of
        Mask_length when Mask_length >= Payload_length ->
            _pipe = gleam_stdlib:bit_array_slice(Mask, 0, Payload_length),
            gleam@result:unwrap(_pipe, <<>>);

        _ ->
            repeat_mask(<<Mask/bitstring, Mask/bitstring>>, Payload_length)
    end.

-file("src/websocks.gleam", 282).
?DOC(
    " Masks the payload of any length using the provided mask. Masking is its own\n"
    " inverse, so this unmasks too. A mask key of no bytes leaves the payload alone.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " let payload = bit_array.from_string(\"Hello\")\n"
    " // Original: H(0x48) e(0x65) l(0x6c) l(0x6c) o(0x6f)\n"
    " // Mask:     0x37     0xfa    0x21    0x3d    0x37\n"
    " // Masked:   0x7f     0x9f    0x4d    0x51    0x58\n"
    " websocks.mask(payload, <<0x37, 0xfa, 0x21, 0x3d>>)\n"
    " // => <<0x7f, 0x9f, 0x4d, 0x51, 0x58>>\n"
    " ```\n"
).
-spec mask(bitstring(), bitstring()) -> bitstring().
mask(Payload, Mask) ->
    case erlang:byte_size(Mask) of
        0 ->
            Payload;

        _ ->
            _pipe = repeat_mask(Mask, erlang:byte_size(Payload)),
            crypto:exor(Payload, _pipe)
    end.

-file("src/websocks.gleam", 374).
-spec init_compression(boolean(), boolean(), integer(), integer()) -> compression().
init_compression(
    Reset_on_compress,
    Reset_on_decompress,
    Deflate_window_bits,
    Inflate_window_bits
) ->
    Inflate_context = zlib:open(),
    zlib:'inflateInit'(Inflate_context, Inflate_window_bits),
    Deflate_context = zlib:open(),
    zlib:'deflateInit'(
        Deflate_context,
        default,
        deflated,
        Deflate_window_bits,
        8,
        default
    ),
    {enabled,
        Inflate_context,
        Inflate_window_bits,
        Deflate_context,
        Deflate_window_bits,
        Reset_on_compress,
        Reset_on_decompress}.

-file("src/websocks.gleam", 403).
-spec compress(compression(), bitstring()) -> bitstring().
compress(State, Payload) ->
    case State of
        disabled ->
            Payload;

        {enabled, _, _, Deflate_context, _, Reset_on_compress, _} ->
            Compressed = begin
                _pipe = zlib:deflate(
                    Deflate_context,
                    <<Payload/bitstring>>,
                    sync
                ),
                erlang:list_to_bitstring(_pipe)
            end,
            Size = erlang:byte_size(Compressed) - 4,
            Compressed@2 = case Compressed of
                <<Compressed@1:Size/binary, 16#00, 16#00, 16#ff, 16#ff>> ->
                    Compressed@1;

                _ ->
                    Compressed
            end,
            case Reset_on_compress of
                true ->
                    zlib:'deflateReset'(Deflate_context),
                    nil;

                false ->
                    nil
            end,
            Compressed@2
    end.

-file("src/websocks.gleam", 430).
-spec decompress(compression(), bitstring(), integer()) -> {ok, bitstring()} |
    {error, nil}.
decompress(State, Payload, Limit) ->
    case State of
        disabled ->
            {ok, Payload};

        {enabled, Inflate_context, _, _, _, _, Reset_on_decompress} ->
            Decompressed = websocks_ffi:inflate_limited(
                Inflate_context,
                <<Payload/bitstring, 16#00, 16#00, 16#ff, 16#ff>>,
                Limit
            ),
            case Reset_on_decompress of
                true ->
                    zlib:'inflateReset'(Inflate_context),
                    nil;

                false ->
                    nil
            end,
            Decompressed
    end.

-file("src/websocks.gleam", 458).
-spec close_compression(compression()) -> nil.
close_compression(State) ->
    case State of
        disabled ->
            nil;

        {enabled, Inflate_context, _, Deflate_context, _, _, _} ->
            zlib:close(Inflate_context),
            zlib:close(Deflate_context),
            nil
    end.

-file("src/websocks.gleam", 535).
?DOC(
    " Creates a new context with optional compression settings and role\n"
    " specification. The role parameter determines how compression parameters are\n"
    " interpreted.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " let extensions = websocks.get_compression_extensions([\n"
    "   \"permessage-deflate\",\n"
    "   \"client_no_context_takeover\",\n"
    " ])\n"
    "\n"
    " websocks.create_context(Some(extensions), websocks.Client)\n"
    " // => Context\n"
    " ```\n"
).
-spec create_context(gleam@option:option(compression_extensions()), role()) -> context().
create_context(Extensions, Role) ->
    Compression = case Extensions of
        {some,
            {compression_extensions,
                Client_no_context_takeover,
                Client_max_window_bits,
                Server_no_context_takeover,
                Server_max_window_bits}} ->
            {Reset_on_compress, Reset_on_decompress} = case Role of
                client ->
                    {Client_no_context_takeover, Server_no_context_takeover};

                server ->
                    {Server_no_context_takeover, Client_no_context_takeover}
            end,
            Client_max_window_bits@1 = begin
                _pipe = gleam@option:map(
                    Client_max_window_bits,
                    fun gleam@int:negate/1
                ),
                gleam@option:unwrap(_pipe, -15)
            end,
            Server_max_window_bits@1 = begin
                _pipe@1 = gleam@option:map(
                    Server_max_window_bits,
                    fun gleam@int:negate/1
                ),
                gleam@option:unwrap(_pipe@1, -15)
            end,
            {Deflate_window_bits, Inflate_window_bits} = case Role of
                client ->
                    {Client_max_window_bits@1, Server_max_window_bits@1};

                server ->
                    {Server_max_window_bits@1, Client_max_window_bits@1}
            end,
            init_compression(
                Reset_on_compress,
                Reset_on_decompress,
                Deflate_window_bits,
                Inflate_window_bits
            );

        none ->
            disabled
    end,
    {context,
        Role,
        {limits, 16777216, 67108864},
        Compression,
        <<>>,
        not_fragmented}.

-file("src/websocks.gleam", 593).
?DOC(
    " Replaces the context's buffering limits. Call before any frames are \n"
    " processed.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " websocks.create_context(None, websocks.Server)\n"
    " |> websocks.with_limits(websocks.Limits(\n"
    "   max_frame_size: 65_536,\n"
    "   max_message_size: 1_048_576,\n"
    " ))\n"
    " ```\n"
).
-spec with_limits(context(), limits()) -> context().
with_limits(Context, Limits) ->
    {context,
        erlang:element(2, Context),
        Limits,
        erlang:element(4, Context),
        erlang:element(5, Context),
        erlang:element(6, Context)}.

-file("src/websocks.gleam", 607).
?DOC(
    " Frees the compression resources. Should be called when the context is no\n"
    " longer needed.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " websocks.close_context(context)\n"
    " // => Nil\n"
    " ```\n"
).
-spec close_context(context()) -> nil.
close_context(Context) ->
    close_compression(erlang:element(4, Context)).

-file("src/websocks.gleam", 611).
-spec update_buffer(context(), bitstring()) -> context().
update_buffer(Context, Data) ->
    {context,
        erlang:element(2, Context),
        erlang:element(3, Context),
        erlang:element(4, Context),
        Data,
        erlang:element(6, Context)}.

-file("src/websocks.gleam", 617).
-spec prepend_buffer(context(), bitstring()) -> bitstring().
prepend_buffer(Context, Data) ->
    case erlang:element(5, Context) of
        <<>> ->
            Data;

        Buffer ->
            <<Buffer/bitstring, Data/bitstring>>
    end.

-file("src/websocks.gleam", 624).
-spec apply_compression(gleam@option:option(compression()), bitstring()) -> bitstring().
apply_compression(Compression, Payload) ->
    case Compression of
        {some, {enabled, _, _, _, _, _, _} = Compression@1} ->
            compress(Compression@1, Payload);

        _ ->
            Payload
    end.

-file("src/websocks.gleam", 634).
-spec join_fragments(list(bitstring())) -> bitstring().
join_fragments(Fragments) ->
    _pipe = Fragments,
    _pipe@1 = lists:reverse(_pipe),
    gleam_stdlib:bit_array_concat(_pipe@1).

-file("src/websocks.gleam", 640).
-spec apply_decompression(compression(), bitstring(), boolean(), integer()) -> {ok,
        bitstring()} |
    {error, resolve_error()}.
apply_decompression(Compression, Payload, Compressed, Limit) ->
    case Compressed of
        true ->
            _pipe = decompress(Compression, Payload, Limit),
            gleam@result:replace_error(_pipe, decompression_failed);

        false ->
            {ok, Payload}
    end.

-file("src/websocks.gleam", 717).
-spec close_code_to_int(close_code()) -> integer().
close_code_to_int(Code) ->
    case Code of
        normal_closure ->
            1000;

        going_away ->
            1001;

        protocol_error ->
            1002;

        unsupported_data ->
            1003;

        invalid_payload_data ->
            1007;

        policy_violation ->
            1008;

        message_too_big ->
            1009;

        mandatory_extension ->
            1010;

        internal_error ->
            1011;

        service_restart ->
            1012;

        try_again_later ->
            1013;

        bad_gateway ->
            1014;

        {application_code, Code@1} ->
            Code@1
    end.

-file("src/websocks.gleam", 735).
-spec close_code_from_int(integer()) -> {ok, close_code()} | {error, nil}.
close_code_from_int(Code) ->
    case Code of
        1000 ->
            {ok, normal_closure};

        1001 ->
            {ok, going_away};

        1002 ->
            {ok, protocol_error};

        1003 ->
            {ok, unsupported_data};

        1007 ->
            {ok, invalid_payload_data};

        1008 ->
            {ok, policy_violation};

        1009 ->
            {ok, message_too_big};

        1010 ->
            {ok, mandatory_extension};

        1011 ->
            {ok, internal_error};

        1012 ->
            {ok, service_restart};

        1013 ->
            {ok, try_again_later};

        1014 ->
            {ok, bad_gateway};

        Code@1 when (Code@1 >= 3000) andalso (Code@1 =< 4999) ->
            {ok, {application_code, Code@1}};

        _ ->
            {error, nil}
    end.

-file("src/websocks.gleam", 776).
-spec fragment_to_frame(fragment_frame(), compression(), integer()) -> {ok,
        frame()} |
    {error, resolve_error()}.
fragment_to_frame(Fragment, Compression, Limit) ->
    {Build, Payload@3, Compressed@3} = case Fragment of
        {continuation_fragment, Payload, Compressed} ->
            {fun(Field@0) -> {continuation, Field@0} end, Payload, Compressed};

        {text_fragment, Payload@1, Compressed@1} ->
            {fun(Field@0) -> {text, Field@0} end, Payload@1, Compressed@1};

        {binary_fragment, Payload@2, Compressed@2} ->
            {fun(Field@0) -> {binary, Field@0} end, Payload@2, Compressed@2}
    end,
    _pipe = apply_decompression(Compression, Payload@3, Compressed@3, Limit),
    gleam@result:map(_pipe, Build).

-file("src/websocks.gleam", 819).
-spec decode_frame(bitstring(), context()) -> {ok,
        {decoded_frame(), bitstring()}} |
    {error, decode_error()}.
decode_frame(Data, Context) ->
    case Data of
        <<Fin:1,
            Rsv1:1,
            Rsv2:1,
            Rsv3:1,
            Opcode:4,
            Masked:1,
            Payload_length:7,
            Rest/bitstring>> ->
            Compressed = Rsv1 =:= 1,
            gleam@result:'try'(case {Compressed, erlang:element(4, Context)} of
                    {true, disabled} ->
                        {error, invalid_frame};

                    {_, _} ->
                        {ok, nil}
                end, fun(_) ->
                    gleam@bool:guard(
                        (Rsv2 =:= 1) orelse (Rsv3 =:= 1),
                        {error, invalid_frame},
                        fun() ->
                            gleam@bool:guard(
                                Compressed andalso (Opcode =:= 0),
                                {error, invalid_frame},
                                fun() ->
                                    Misdirected_mask = case {erlang:element(
                                            2,
                                            Context
                                        ),
                                        Masked} of
                                        {server, 0} ->
                                            true;

                                        {client, 1} ->
                                            true;

                                        {_, _} ->
                                            false
                                    end,
                                    gleam@bool:guard(
                                        Misdirected_mask,
                                        {error, invalid_frame},
                                        fun() ->
                                            Control = Opcode >= 8,
                                            gleam@bool:guard(
                                                Control andalso ((Payload_length
                                                > 125)
                                                orelse (Fin =:= 0)),
                                                {error, invalid_frame},
                                                fun() ->
                                                    gleam@result:'try'(
                                                        case Payload_length of
                                                            126 ->
                                                                case Rest of
                                                                    <<Extended:16,
                                                                        Rest@1/bitstring>> when Extended > 125 ->
                                                                        {ok,
                                                                            {Extended,
                                                                                Rest@1}};

                                                                    <<_:16,
                                                                        _/bitstring>> ->
                                                                        {error,
                                                                            invalid_frame};

                                                                    _ ->
                                                                        {error,
                                                                            {not_enough_data,
                                                                                Data}}
                                                                end;

                                                            127 ->
                                                                case Rest of
                                                                    <<0:1,
                                                                        Extended@1:63,
                                                                        Rest@2/bitstring>> when Extended@1 > 65535 ->
                                                                        {ok,
                                                                            {Extended@1,
                                                                                Rest@2}};

                                                                    <<_:1,
                                                                        _:63,
                                                                        _/bitstring>> ->
                                                                        {error,
                                                                            invalid_frame};

                                                                    _ ->
                                                                        {error,
                                                                            {not_enough_data,
                                                                                Data}}
                                                                end;

                                                            _ ->
                                                                {ok,
                                                                    {Payload_length,
                                                                        Rest}}
                                                        end,
                                                        fun(_use0) ->
                                                            {Payload_length@1,
                                                                Rest@3} = _use0,
                                                            gleam@bool:guard(
                                                                Payload_length@1
                                                                > erlang:element(
                                                                    2,
                                                                    erlang:element(
                                                                        3,
                                                                        Context
                                                                    )
                                                                ),
                                                                {error,
                                                                    {frame_too_large,
                                                                        Payload_length@1,
                                                                        erlang:element(
                                                                            2,
                                                                            erlang:element(
                                                                                3,
                                                                                Context
                                                                            )
                                                                        )}},
                                                                fun() ->
                                                                    gleam@result:'try'(
                                                                        case {Masked,
                                                                            Rest@3} of
                                                                            {1,
                                                                                <<Mask_key:4/binary,
                                                                                    Payload:Payload_length@1/binary,
                                                                                    Rest@4/bitstring>>} ->
                                                                                {ok,
                                                                                    {mask(
                                                                                            Payload,
                                                                                            Mask_key
                                                                                        ),
                                                                                        Rest@4}};

                                                                            {1,
                                                                                _} ->
                                                                                {error,
                                                                                    {not_enough_data,
                                                                                        Data}};

                                                                            {0,
                                                                                <<Payload@1:Payload_length@1/binary,
                                                                                    Rest@5/bitstring>>} ->
                                                                                {ok,
                                                                                    {Payload@1,
                                                                                        Rest@5}};

                                                                            {0,
                                                                                _} ->
                                                                                {error,
                                                                                    {not_enough_data,
                                                                                        Data}};

                                                                            {_,
                                                                                _} ->
                                                                                {error,
                                                                                    invalid_frame}
                                                                        end,
                                                                        fun(
                                                                            _use0@1
                                                                        ) ->
                                                                            {Payload@2,
                                                                                Rest@6} = _use0@1,
                                                                            gleam@result:'try'(
                                                                                case Opcode of
                                                                                    0 ->
                                                                                        {ok,
                                                                                            {fragment_payload,
                                                                                                {continuation_fragment,
                                                                                                    Payload@2,
                                                                                                    Compressed}}};

                                                                                    1 ->
                                                                                        {ok,
                                                                                            {fragment_payload,
                                                                                                {text_fragment,
                                                                                                    Payload@2,
                                                                                                    Compressed}}};

                                                                                    2 ->
                                                                                        {ok,
                                                                                            {fragment_payload,
                                                                                                {binary_fragment,
                                                                                                    Payload@2,
                                                                                                    Compressed}}};

                                                                                    8 ->
                                                                                        case Payload@2 of
                                                                                            <<>> ->
                                                                                                {ok,
                                                                                                    {control_payload,
                                                                                                        {close,
                                                                                                            no_close_reason}}};

                                                                                            <<Code:16,
                                                                                                Data@1/bitstring>> ->
                                                                                                gleam@result:'try'(
                                                                                                    begin
                                                                                                        _pipe = close_code_from_int(
                                                                                                            Code
                                                                                                        ),
                                                                                                        gleam@result:replace_error(
                                                                                                            _pipe,
                                                                                                            invalid_frame
                                                                                                        )
                                                                                                    end,
                                                                                                    fun(
                                                                                                        Code@1
                                                                                                    ) ->
                                                                                                        gleam@result:'try'(
                                                                                                            begin
                                                                                                                _pipe@1 = websocks_ffi:to_string(
                                                                                                                    Data@1
                                                                                                                ),
                                                                                                                gleam@result:replace_error(
                                                                                                                    _pipe@1,
                                                                                                                    invalid_frame
                                                                                                                )
                                                                                                            end,
                                                                                                            fun(
                                                                                                                Reason
                                                                                                            ) ->
                                                                                                                {ok,
                                                                                                                    {control_payload,
                                                                                                                        {close,
                                                                                                                            {close_reason,
                                                                                                                                Code@1,
                                                                                                                                Reason}}}}
                                                                                                            end
                                                                                                        )
                                                                                                    end
                                                                                                );

                                                                                            _ ->
                                                                                                {error,
                                                                                                    invalid_frame}
                                                                                        end;

                                                                                    9 ->
                                                                                        {ok,
                                                                                            {control_payload,
                                                                                                {ping,
                                                                                                    Payload@2}}};

                                                                                    10 ->
                                                                                        {ok,
                                                                                            {control_payload,
                                                                                                {pong,
                                                                                                    Payload@2}}};

                                                                                    _ ->
                                                                                        {error,
                                                                                            invalid_frame}
                                                                                end,
                                                                                fun(
                                                                                    Decoded_payload
                                                                                ) ->
                                                                                    case {Fin,
                                                                                        Decoded_payload} of
                                                                                        {1,
                                                                                            {control_payload,
                                                                                                Control@1}} ->
                                                                                            {ok,
                                                                                                {{resolved,
                                                                                                        {control,
                                                                                                            Control@1}},
                                                                                                    Rest@6}};

                                                                                        {_,
                                                                                            {control_payload,
                                                                                                _}} ->
                                                                                            {error,
                                                                                                invalid_frame};

                                                                                        {1,
                                                                                            {fragment_payload,
                                                                                                Fragment}} ->
                                                                                            {ok,
                                                                                                {{complete,
                                                                                                        Fragment},
                                                                                                    Rest@6}};

                                                                                        {_,
                                                                                            {fragment_payload,
                                                                                                Fragment@1}} ->
                                                                                            {ok,
                                                                                                {{incomplete,
                                                                                                        Fragment@1},
                                                                                                    Rest@6}}
                                                                                    end
                                                                                end
                                                                            )
                                                                        end
                                                                    )
                                                                end
                                                            )
                                                        end
                                                    )
                                                end
                                            )
                                        end
                                    )
                                end
                            )
                        end
                    )
                end);

        _ ->
            {error, {not_enough_data, Data}}
    end.

-file("src/websocks.gleam", 952).
-spec encode_frame(
    frame(),
    boolean(),
    gleam@option:option(compression()),
    gleam@option:option(bitstring())
) -> bitstring().
encode_frame(Frame, Final, Compression, Masking) ->
    {Opcode, Payload@6} = case Frame of
        {continuation, Payload} ->
            {0, Payload};

        {text, Payload@1} ->
            {1, apply_compression(Compression, Payload@1)};

        {binary, Payload@2} ->
            {2, apply_compression(Compression, Payload@2)};

        {control, {ping, Payload@3}} ->
            {9, Payload@3};

        {control, {pong, Payload@4}} ->
            {10, Payload@4};

        {control, {close, Reason}} ->
            Payload@5 = case Reason of
                no_close_reason ->
                    <<>>;

                {close_reason, Code, Reason@1} ->
                    Code@1 = close_code_to_int(Code),
                    <<Code@1:16, Reason@1/binary>>
            end,
            {8, Payload@5}
    end,
    Payload_length = erlang:byte_size(Payload@6),
    Encoded_payload_length = case Payload_length of
        _ when Payload_length =< 125 ->
            Payload_length;

        _ when Payload_length =< 65535 ->
            126;

        _ ->
            127
    end,
    Extended_payload = case Encoded_payload_length of
        126 ->
            <<Payload_length:16>>;

        127 ->
            <<Payload_length:64>>;

        _ ->
            <<>>
    end,
    {Mask_bit, Mask, Payload@7} = case Masking of
        {some, Mask_bytes} ->
            {1, Mask_bytes, mask(Payload@6, Mask_bytes)};

        none ->
            {0, <<>>, Payload@6}
    end,
    Rsv1 = case Compression of
        {some, {enabled, _, _, _, _, _, _}} ->
            1;

        _ ->
            0
    end,
    Fin = case Final of
        true ->
            1;

        false ->
            0
    end,
    <<Fin:1,
        Rsv1:1,
        0:2,
        Opcode:4,
        Mask_bit:1,
        Encoded_payload_length:7,
        Extended_payload/bitstring,
        Mask/bitstring,
        Payload@7/bitstring>>.

-file("src/websocks.gleam", 1021).
?DOC(
    " Encodes a text frame with the given payload, context and masking. If the\n"
    " context has compression enabled, the payload will be compressed.\n"
).
-spec encode_text_frame(
    bitstring(),
    context(),
    gleam@option:option(bitstring())
) -> bitstring().
encode_text_frame(Payload, Context, Masking) ->
    encode_frame(
        {text, Payload},
        true,
        {some, erlang:element(4, Context)},
        Masking
    ).

-file("src/websocks.gleam", 1036).
?DOC(
    " Encodes a binary frame with the given payload, context and mask. If the\n"
    " context has compression enabled, the payload will be compressed.\n"
).
-spec encode_binary_frame(
    bitstring(),
    context(),
    gleam@option:option(bitstring())
) -> bitstring().
encode_binary_frame(Payload, Context, Masking) ->
    encode_frame(
        {binary, Payload},
        true,
        {some, erlang:element(4, Context)},
        Masking
    ).

-file("src/websocks.gleam", 1050).
?DOC(" Encodes a ping frame with the given payload and mask.\n").
-spec encode_ping_frame(bitstring(), gleam@option:option(bitstring())) -> bitstring().
encode_ping_frame(Payload, Masking) ->
    encode_frame({control, {ping, Payload}}, true, none, Masking).

-file("src/websocks.gleam", 1063).
?DOC(" Encodes a pong frame with the given payload and mask.\n").
-spec encode_pong_frame(bitstring(), gleam@option:option(bitstring())) -> bitstring().
encode_pong_frame(Payload, Masking) ->
    encode_frame({control, {pong, Payload}}, true, none, Masking).

-file("src/websocks.gleam", 1076).
?DOC(" Encodes a close frame with the given reason and mask.\n").
-spec encode_close_frame(close_reason(), gleam@option:option(bitstring())) -> bitstring().
encode_close_frame(Reason, Masking) ->
    encode_frame({control, {close, Reason}}, true, none, Masking).

-file("src/websocks.gleam", 1133).
?DOC(" Adds a read to the context's buffer, ready to be drained by `next_frame`.\n").
-spec push_data(context(), bitstring()) -> context().
push_data(Context, Data) ->
    update_buffer(Context, prepend_buffer(Context, Data)).

-file("src/websocks.gleam", 1270).
-spec check_message_size(context(), integer()) -> {ok, nil} |
    {error, resolve_error()}.
check_message_size(Context, Size) ->
    case Size > erlang:element(3, erlang:element(3, Context)) of
        true ->
            {error,
                {message_too_large,
                    Size,
                    erlang:element(3, erlang:element(3, Context))}};

        false ->
            {ok, nil}
    end.

-file("src/websocks.gleam", 1281).
-spec begin_fragmentation(
    context(),
    fun((bitstring()) -> frame()),
    bitstring(),
    boolean()
) -> {ok, {gleam@option:option(frame()), context()}} | {error, resolve_error()}.
begin_fragmentation(Context, Frame_builder, Payload, Compressed) ->
    Accumulated_size = erlang:byte_size(Payload),
    gleam@result:'try'(
        check_message_size(Context, Accumulated_size),
        fun(_) ->
            {ok,
                {none,
                    {context,
                        erlang:element(2, Context),
                        erlang:element(3, Context),
                        erlang:element(4, Context),
                        erlang:element(5, Context),
                        {fragmenting,
                            Frame_builder,
                            [Payload],
                            Accumulated_size,
                            Compressed}}}}
        end
    ).

-file("src/websocks.gleam", 1183).
-spec resolve_frame(decoded_frame(), context()) -> {ok,
        {gleam@option:option(frame()), context()}} |
    {error, resolve_error()}.
resolve_frame(Decoded_frame, Context) ->
    case {Decoded_frame, erlang:element(6, Context)} of
        {{resolved, {text, Payload}}, _} ->
            case websocks_ffi:is_utf8(Payload) of
                true ->
                    {ok, {{some, {text, Payload}}, Context}};

                false ->
                    {error, not_utf8}
            end;

        {{resolved, Frame}, _} ->
            {ok, {{some, Frame}, Context}};

        {{complete, {continuation_fragment, _, _}}, not_fragmented} ->
            {error, orphaned_continuation};

        {{complete, Fragment}, not_fragmented} ->
            gleam@result:'try'(
                fragment_to_frame(
                    Fragment,
                    erlang:element(4, Context),
                    erlang:element(3, erlang:element(3, Context))
                ),
                fun(Frame@1) -> resolve_frame({resolved, Frame@1}, Context) end
            );

        {{incomplete, {text_fragment, Payload@1, Compressed}}, not_fragmented} ->
            begin_fragmentation(
                Context,
                fun(Field@0) -> {text, Field@0} end,
                Payload@1,
                Compressed
            );

        {{incomplete, {binary_fragment, Payload@2, Compressed@1}},
            not_fragmented} ->
            begin_fragmentation(
                Context,
                fun(Field@0) -> {binary, Field@0} end,
                Payload@2,
                Compressed@1
            );

        {{incomplete, {continuation_fragment, _, _}}, not_fragmented} ->
            {error, orphaned_continuation};

        {{incomplete, {continuation_fragment, Payload@3, _}},
            {fragmenting, _, Accumulated_payload, Accumulated_size, _} = Fragmenting} ->
            Accumulated_size@1 = Accumulated_size + erlang:byte_size(Payload@3),
            gleam@result:'try'(
                check_message_size(Context, Accumulated_size@1),
                fun(_) ->
                    {ok,
                        {none,
                            {context,
                                erlang:element(2, Context),
                                erlang:element(3, Context),
                                erlang:element(4, Context),
                                erlang:element(5, Context),
                                {fragmenting,
                                    erlang:element(2, Fragmenting),
                                    [Payload@3 | Accumulated_payload],
                                    Accumulated_size@1,
                                    erlang:element(5, Fragmenting)}}}}
                end
            );

        {{incomplete, _}, {fragmenting, _, _, _, _}} ->
            {error, concurrent_fragmentation};

        {{complete, {continuation_fragment, Payload@4, _}},
            {fragmenting,
                Frame_builder,
                Accumulated_payload@1,
                Accumulated_size@2,
                Compressed@2}} ->
            Accumulated_size@3 = Accumulated_size@2 + erlang:byte_size(
                Payload@4
            ),
            gleam@result:'try'(
                check_message_size(Context, Accumulated_size@3),
                fun(_) ->
                    gleam@result:'try'(
                        apply_decompression(
                            erlang:element(4, Context),
                            join_fragments([Payload@4 | Accumulated_payload@1]),
                            Compressed@2,
                            erlang:element(3, erlang:element(3, Context))
                        ),
                        fun(Complete_payload) ->
                            resolve_frame(
                                {resolved, Frame_builder(Complete_payload)},
                                {context,
                                    erlang:element(2, Context),
                                    erlang:element(3, Context),
                                    erlang:element(4, Context),
                                    erlang:element(5, Context),
                                    not_fragmented}
                            )
                        end
                    )
                end
            );

        {{complete, _}, {fragmenting, _, _, _, _}} ->
            {error, fragmentation_interrupted}
    end.

-file("src/websocks.gleam", 1163).
?DOC(
    " Decodes the next frame from the context's buffer, resolving fragmentation and\n"
    " decompression. Fragments are consumed internally, so `MoreData` always means\n"
    " the connection needs another read rather than another call.\n"
    "\n"
    " ### Example\n"
    "\n"
    " ```gleam\n"
    " // 0x81 : fin=1, rsv1-3=0, opcode=1\n"
    " // 0x05 : mask=0, payload length=5\n"
    " let frame = <<0x81, 0x05>>\n"
    " // 0x48 0x65 0x6c 0x6c 0x6f : \"Hello\"\n"
    " let payload = <<0x48, 0x65, 0x6c, 0x6c, 0x6f>>\n"
    "\n"
    " let context =\n"
    "   websocks.create_context(None, websocks.Client)\n"
    "   |> websocks.push_data(<<frame:bits, payload:bits, frame:bits>>)\n"
    "\n"
    " let assert Ok(websocks.Decoded(frame:, context:)) =\n"
    "   websocks.next_frame(context)\n"
    " // frame => Text(<<\"Hello\">>)\n"
    "\n"
    " // The trailing header alone is not a whole frame, so it stays buffered.\n"
    " websocks.next_frame(context)\n"
    " // => Ok(MoreData(context))\n"
    " ```\n"
).
-spec next_frame(context()) -> {ok, decoded()} | {error, process_error()}.
next_frame(Context) ->
    case decode_frame(erlang:element(5, Context), Context) of
        {error, {not_enough_data, Remaining}} ->
            {ok, {more_data, update_buffer(Context, Remaining)}};

        {error, Error} ->
            {error, {decode_failed, Error}};

        {ok, {Decoded_frame, Rest}} ->
            Context@1 = update_buffer(Context, Rest),
            case resolve_frame(Decoded_frame, Context@1) of
                {error, Error@1} ->
                    {error, {resolve_failed, Error@1}};

                {ok, {{some, Frame}, Context@2}} ->
                    {ok, {decoded, Frame, Context@2}};

                {ok, {none, Context@3}} ->
                    next_frame(Context@3)
            end
    end.

-file("src/websocks.gleam", 1311).
?DOC(false).
-spec extract_accumulating_frame(context()) -> {ok, frame()} | {error, nil}.
extract_accumulating_frame(Context) ->
    case Context of
        {context,
            _,
            _,
            _,
            _,
            {fragmenting, Frame_builder, Accumulated_payload, _, _}} ->
            {ok, Frame_builder(join_fragments(Accumulated_payload))};

        {context, _, _, _, _, not_fragmented} ->
            {error, nil}
    end.

-file("src/websocks.gleam", 1322).
?DOC(false).
-spec extract_buffer(context()) -> bitstring().
extract_buffer(Context) ->
    erlang:element(5, Context).

-file("src/websocks.gleam", 1327).
?DOC(false).
-spec is_empty_context(context()) -> boolean().
is_empty_context(Context) ->
    case Context of
        {context, _, _, _, _, not_fragmented} ->
            true;

        {context, _, _, _, _, {fragmenting, _, _, _, _}} ->
            false
    end.

-file("src/websocks.gleam", 1335).
?DOC(false).
-spec compress_payload(bitstring()) -> bitstring().
compress_payload(Payload) ->
    compress(init_compression(false, false, -15, -15), Payload).
