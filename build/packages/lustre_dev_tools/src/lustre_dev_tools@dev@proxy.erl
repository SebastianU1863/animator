-module(lustre_dev_tools@dev@proxy).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre_dev_tools/dev/proxy.gleam").
-export([new/2, get_proxies_from_config/2, handle/4, handle_websocket/3]).
-export_type([proxy/0, from_client/0, from_proxy/0, web_socket_proxy_to_relay_state/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(false).

-type proxy() :: {proxy, binary(), gleam@uri:uri()}.

-type from_client() :: {client_sent_text, binary()} |
    {client_sent_bits, bitstring()} |
    client_closed.

-type from_proxy() :: {proxy_sent_text, binary()} |
    {proxy_sent_bits, bitstring()} |
    proxy_closed |
    {client_sent_subject, gleam@erlang@process:subject(from_client())}.

-type web_socket_proxy_to_relay_state() :: {buffering, list(from_client())} |
    {connected, gleam@erlang@process:subject(from_client())}.

-file("src/lustre_dev_tools/dev/proxy.gleam", 50).
?DOC(false).
-spec new(binary(), binary()) -> {ok, proxy()} |
    {error, lustre_dev_tools@error:error()}.
new(From, To) ->
    case {From, gleam_stdlib:uri_parse(To)} of
        {<<""/utf8>>, {error, _}} ->
            {error, proxy_missing_from_to};

        {<<""/utf8>>, _} ->
            {error, proxy_missing_from};

        {_, {error, _}} ->
            {error, proxy_missing_to};

        {_, {ok, {uri, _, _, none, _, _, _, _}}} ->
            {error, proxy_missing_to};

        {<<"/"/utf8, _/binary>>,
            {ok, {uri, _, _, {some, _}, _, _, _, _} = To@1}} ->
            {ok, {proxy, From, To@1}};

        {_, {ok, {uri, _, _, {some, _}, _, _, _, _} = To@2}} ->
            {ok, {proxy, <<"/"/utf8, From/binary>>, To@2}}
    end.

-file("src/lustre_dev_tools/dev/proxy.gleam", 67).
?DOC(false).
-spec parse_proxy(gleam@dict:dict(binary(), tom:toml())) -> {ok, proxy()} |
    {error, lustre_dev_tools@error:error()}.
parse_proxy(Options) ->
    gleam@result:'try'(
        begin
            _pipe = tom:get_string(Options, [<<"from"/utf8>>]),
            gleam@result:replace_error(_pipe, proxy_missing_from)
        end,
        fun(From) ->
            gleam@result:'try'(
                begin
                    _pipe@1 = tom:get_string(Options, [<<"to"/utf8>>]),
                    gleam@result:replace_error(_pipe@1, proxy_missing_to)
                end,
                fun(To) -> new(From, To) end
            )
        end
    ).

-file("src/lustre_dev_tools/dev/proxy.gleam", 79).
?DOC(false).
-spec get_proxies_from_config(
    gleam@dict:dict(binary(), tom:toml()),
    list(binary())
) -> {ok, list(proxy())} | {error, lustre_dev_tools@error:error()}.
get_proxies_from_config(Config, Path) ->
    case tom:get(Config, Path) of
        {ok, Proxy_toml} ->
            case Proxy_toml of
                {inline_table, Table} ->
                    _pipe = Table,
                    _pipe@1 = parse_proxy(_pipe),
                    gleam@result:map(_pipe@1, fun gleam@list:wrap/1);

                {table, Table} ->
                    _pipe = Table,
                    _pipe@1 = parse_proxy(_pipe),
                    gleam@result:map(_pipe@1, fun gleam@list:wrap/1);

                {array, Array} ->
                    _pipe@2 = Array,
                    _pipe@3 = gleam@list:map(
                        _pipe@2,
                        fun(Table@1) -> case Table@1 of
                                {inline_table, Proxy} ->
                                    parse_proxy(Proxy);

                                {table, Proxy} ->
                                    parse_proxy(Proxy);

                                _ ->
                                    {error, proxy_invalid_config}
                            end end
                    ),
                    gleam@result:all(_pipe@3);

                _ ->
                    {error, proxy_invalid_config}
            end;

        {error, E} ->
            case E of
                {not_found, _} ->
                    {ok, []};

                {wrong_type, _, _, _} ->
                    {error, proxy_invalid_config}
            end
    end.

-file("src/lustre_dev_tools/dev/proxy.gleam", 112).
?DOC(false).
-spec match_proxy(gleam@http@request:request(any()), list(proxy())) -> {ok,
        gleam@uri:uri()} |
    {error, nil}.
match_proxy(Request, Proxies) ->
    gleam@list:find_map(
        Proxies,
        fun(Proxy) ->
            case gleam@string:split_once(
                erlang:element(8, Request),
                erlang:element(2, Proxy)
            ) of
                {ok, {<<""/utf8>>, Path}} ->
                    {ok,
                        begin
                            _record = erlang:element(3, Proxy),
                            {uri,
                                erlang:element(2, _record),
                                erlang:element(3, _record),
                                erlang:element(4, _record),
                                erlang:element(5, _record),
                                filepath:join(
                                    erlang:element(6, erlang:element(3, Proxy)),
                                    Path
                                ),
                                erlang:element(7, _record),
                                erlang:element(8, _record)}
                        end};

                {ok, _} ->
                    {error, nil};

                {error, _} ->
                    {error, nil}
            end
        end
    ).

-file("src/lustre_dev_tools/dev/proxy.gleam", 127).
?DOC(false).
-spec handle(
    gleam@http@request:request(wisp@internal:connection()),
    list(proxy()),
    integer(),
    fun(() -> gleam@http@response:response(wisp:body()))
) -> gleam@http@response:response(wisp:body()).
handle(Request, Proxies, Timeout, Next) ->
    case match_proxy(Request, Proxies) of
        {ok, To} ->
            Host@1 = case erlang:element(4, To) of
                {some, Host} -> Host;
                _assert_fail ->
                    erlang:error(#{gleam_error => let_assert,
                                message => <<"Pattern match failed, no pattern matched the value."/utf8>>,
                                file => <<?FILEPATH/utf8>>,
                                module => <<"lustre_dev_tools/dev/proxy"/utf8>>,
                                function => <<"handle"/utf8>>,
                                line => 135,
                                value => _assert_fail,
                                start => 3816,
                                'end' => 3847,
                                pattern_start => 3827,
                                pattern_end => 3837})
            end,
            Body@1 = case wisp:read_body_bits(Request) of
                {ok, Body} -> Body;
                _assert_fail@1 ->
                    erlang:error(#{gleam_error => let_assert,
                                message => <<"Pattern match failed, no pattern matched the value."/utf8>>,
                                file => <<?FILEPATH/utf8>>,
                                module => <<"lustre_dev_tools/dev/proxy"/utf8>>,
                                function => <<"handle"/utf8>>,
                                line => 136,
                                value => _assert_fail@1,
                                start => 3854,
                                'end' => 3904,
                                pattern_start => 3865,
                                pattern_end => 3873})
            end,
            Config = begin
                _pipe = gleam@httpc:configure(),
                gleam@httpc:timeout(_pipe, Timeout * 1000)
            end,
            _pipe@1 = {request,
                erlang:element(2, Request),
                erlang:element(3, Request),
                Body@1,
                case gleam@option:map(
                    erlang:element(2, To),
                    fun string:lowercase/1
                ) of
                    {some, <<"https"/utf8>>} ->
                        https;

                    _ ->
                        http
                end,
                Host@1,
                erlang:element(5, To),
                erlang:element(6, To),
                erlang:element(9, Request)},
            _pipe@2 = gleam@httpc:dispatch_bits(Config, _pipe@1),
            _pipe@3 = gleam@result:map(
                _pipe@2,
                fun(_capture) ->
                    gleam@http@response:map(
                        _capture,
                        fun gleam@bytes_tree:from_bit_array/1
                    )
                end
            ),
            _pipe@4 = gleam@result:map(
                _pipe@3,
                fun(_capture@1) ->
                    gleam@http@response:map(
                        _capture@1,
                        fun(Field@0) -> {bytes, Field@0} end
                    )
                end
            ),
            gleam@result:lazy_unwrap(
                _pipe@4,
                fun() -> _pipe@5 = gleam@http@response:new(500),
                    gleam@http@response:set_body(
                        _pipe@5,
                        {bytes, gleam@bytes_tree:new()}
                    ) end
            );

        {error, _} ->
            Next()
    end.

-file("src/lustre_dev_tools/dev/proxy.gleam", 165).
?DOC(false).
-spec forward_to_client(web_socket_proxy_to_relay_state(), from_client()) -> collie:next(web_socket_proxy_to_relay_state(), from_proxy()).
forward_to_client(State, Message) ->
    case State of
        {connected, Client} ->
            gleam@erlang@process:send(Client, Message),
            collie:continue(State);

        {buffering, Buffer} ->
            collie:continue({buffering, [Message | Buffer]})
    end.

-file("src/lustre_dev_tools/dev/proxy.gleam", 179).
?DOC(false).
-spec is_websocket_upgrade(
    gleam@http@request:request(mist@internal@http:connection())
) -> boolean().
is_websocket_upgrade(Request) ->
    Upgrade_is_websocket = case gleam@http@request:get_header(
        Request,
        <<"upgrade"/utf8>>
    ) of
        {ok, Value} ->
            string:lowercase(Value) =:= <<"websocket"/utf8>>;

        {error, _} ->
            false
    end,
    Connection_has_upgrade = case gleam@http@request:get_header(
        Request,
        <<"connection"/utf8>>
    ) of
        {ok, Value@1} ->
            gleam@list:any(
                gleam@string:split(Value@1, <<","/utf8>>),
                fun(Token) ->
                    string:lowercase(gleam@string:trim(Token)) =:= <<"upgrade"/utf8>>
                end
            );

        {error, _} ->
            false
    end,
    Upgrade_is_websocket andalso Connection_has_upgrade.

-file("src/lustre_dev_tools/dev/proxy.gleam", 218).
?DOC(false).
-spec start_websocket_proxy(
    gleam@http@request:request(mist@internal@http:connection()),
    gleam@uri:uri()
) -> {ok,
        gleam@otp@actor:started(gleam@erlang@process:subject(collie:websocket_message(from_proxy())))} |
    {error, nil}.
start_websocket_proxy(Request, To) ->
    Host@1 = case erlang:element(4, To) of
        {some, Host} -> Host;
        _assert_fail ->
            erlang:error(#{gleam_error => let_assert,
                        message => <<"Pattern match failed, no pattern matched the value."/utf8>>,
                        file => <<?FILEPATH/utf8>>,
                        module => <<"lustre_dev_tools/dev/proxy"/utf8>>,
                        function => <<"start_websocket_proxy"/utf8>>,
                        line => 222,
                        value => _assert_fail,
                        start => 6083,
                        'end' => 6114,
                        pattern_start => 6094,
                        pattern_end => 6104})
    end,
    _pipe = collie:new(
        {request,
            erlang:element(2, Request),
            erlang:element(3, Request),
            nil,
            case gleam@option:map(erlang:element(2, To), fun string:lowercase/1) of
                {some, <<"https"/utf8>>} ->
                    https;

                {some, <<"wss"/utf8>>} ->
                    https;

                _ ->
                    http
            end,
            Host@1,
            erlang:element(5, To),
            erlang:element(6, To),
            erlang:element(9, Request)},
        {buffering, []}
    ),
    _pipe@1 = collie:on_message(
        _pipe,
        fun(Connection, State, Message) -> case Message of
                {text, Text} ->
                    forward_to_client(State, {client_sent_text, Text});

                {binary, Data} ->
                    forward_to_client(State, {client_sent_bits, Data});

                {user, {client_sent_subject, Client}} ->
                    case State of
                        {buffering, Buffer} ->
                            gleam@list:fold_right(
                                Buffer,
                                nil,
                                fun(_, Message@1) ->
                                    gleam@erlang@process:send(Client, Message@1)
                                end
                            );

                        {connected, _} ->
                            nil
                    end,
                    collie:continue({connected, Client});

                {user, {proxy_sent_text, Text@1}} ->
                    _ = collie:send_text_frame(Connection, Text@1),
                    collie:continue(State);

                {user, {proxy_sent_bits, Data@1}} ->
                    _ = collie:send_binary_frame(Connection, Data@1),
                    collie:continue(State);

                {user, proxy_closed} ->
                    _ = collie:send_close_frame(Connection, no_close_reason),
                    collie:continue(State)
            end end
    ),
    _pipe@2 = collie:on_close(_pipe@1, fun(State@1, _) -> case State@1 of
                {connected, Client@1} ->
                    gleam@erlang@process:send(Client@1, client_closed);

                {buffering, _} ->
                    nil
            end end),
    _pipe@3 = collie:start(_pipe@2),
    gleam@result:replace_error(_pipe@3, nil).

-file("src/lustre_dev_tools/dev/proxy.gleam", 282).
?DOC(false).
-spec return_websocket_proxy(
    gleam@http@request:request(mist@internal@http:connection()),
    gleam@erlang@process:subject(collie:websocket_message(from_proxy()))
) -> gleam@http@response:response(mist:response_data()).
return_websocket_proxy(Request, Proxy) ->
    mist:websocket(Request, fun(State, Message, Connection) -> case Message of
                {text, Text} ->
                    gleam@erlang@process:send(
                        Proxy,
                        collie:to_user_message({proxy_sent_text, Text})
                    ),
                    mist:continue(State);

                {binary, Data} ->
                    gleam@erlang@process:send(
                        Proxy,
                        collie:to_user_message({proxy_sent_bits, Data})
                    ),
                    mist:continue(State);

                {custom, {client_sent_text, Text@1}} ->
                    _ = mist:send_text_frame(Connection, Text@1),
                    mist:continue(State);

                {custom, {client_sent_bits, Data@1}} ->
                    _ = mist:send_binary_frame(Connection, Data@1),
                    mist:continue(State);

                {custom, client_closed} ->
                    mist:stop();

                closed ->
                    gleam@erlang@process:send(
                        Proxy,
                        collie:to_user_message(proxy_closed)
                    ),
                    mist:stop();

                shutdown ->
                    gleam@erlang@process:send(
                        Proxy,
                        collie:to_user_message(proxy_closed)
                    ),
                    mist:stop()
            end end, fun(_) ->
            Client = gleam@erlang@process:new_subject(),
            Selector = begin
                _pipe = gleam_erlang_ffi:new_selector(),
                gleam@erlang@process:select(_pipe, Client)
            end,
            gleam@erlang@process:send(
                Proxy,
                collie:to_user_message({client_sent_subject, Client})
            ),
            {nil, {some, Selector}}
        end, fun(_) -> nil end).

-file("src/lustre_dev_tools/dev/proxy.gleam", 196).
?DOC(false).
-spec handle_websocket(
    gleam@http@request:request(mist@internal@http:connection()),
    list(proxy()),
    fun(() -> gleam@http@response:response(mist:response_data()))
) -> gleam@http@response:response(mist:response_data()).
handle_websocket(Request, Proxies, Next) ->
    gleam@bool:lazy_guard(
        not is_websocket_upgrade(Request),
        Next,
        fun() ->
            Result = begin
                gleam@result:'try'(
                    match_proxy(Request, Proxies),
                    fun(To) ->
                        gleam@result:'try'(
                            start_websocket_proxy(Request, To),
                            fun(_use0) ->
                                {started, _, Proxy} = _use0,
                                {ok, Proxy}
                            end
                        )
                    end
                )
            end,
            case Result of
                {ok, Proxy@1} ->
                    return_websocket_proxy(Request, Proxy@1);

                _ ->
                    Next()
            end
        end
    ).
