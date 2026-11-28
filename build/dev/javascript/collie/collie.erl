-module(collie).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/collie.gleam").
-export([continue/1, continue_with_selector/2, stop/0, stop_abnormal/1, initialised/1, selecting/2, returning/2, socket_reason_to_string/1, close_code_to_string/1, close_reason_to_string/1, new/2, new_with_initialiser/2, with_connection_timeout/2, with_limits/2, named/2, on_message/2, on_close/2, to_user_message/1, start/1, supervised/1, factory/1, send_ping/2, send_text_frame/2, send_binary_frame/2, send_close_frame/2]).
-export_type([next/2, initialised/3, message/1, connection/0, socket_reason/0, close_code/0, close_reason/0, limits/0, builder/4, websocket_state/2, websocket_message/1, select_record/0, resolve_state/2]).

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
    "     header: \"Builder\",\n"
    "     functions: [\n"
    "       \"new\",\n"
    "       \"new_with_initialiser\",\n"
    "       \"with_connection_timeout\",\n"
    "       \"with_limits\",\n"
    "       \"named\",\n"
    "       \"on_message\",\n"
    "       \"on_close\"\n"
    "     ]\n"
    "   },\n"
    "   {\n"
    "     header: \"Initialiser\",\n"
    "     functions: [\"initialised\", \"selecting\", \"returning\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"Start\",\n"
    "     functions: [\"start\", \"supervised\", \"factory\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"Handler\",\n"
    "     functions: [\n"
    "       \"continue\",\n"
    "       \"continue_with_selector\",\n"
    "       \"stop\",\n"
    "       \"stop_abnormal\",\n"
    "       \"send_ping\",\n"
    "       \"send_text_frame\",\n"
    "       \"send_binary_frame\",\n"
    "       \"send_close_frame\"\n"
    "     ]\n"
    "   },\n"
    "   {\n"
    "     header: \"User messages\",\n"
    "     functions: [\"to_user_message\"]\n"
    "   },\n"
    "   {\n"
    "     header: \"To string\",\n"
    "     functions: [\n"
    "       \"close_code_to_string\",\n"
    "       \"close_reason_to_string\",\n"
    "       \"socket_reason_to_string\"\n"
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

-opaque next(HLX, HLY) :: {continue,
        HLX,
        gleam@option:option(gleam@erlang@process:selector(HLY))} |
    normal_stop |
    {abnormal_stop, binary()}.

-opaque initialised(HLZ, HMA, HMB) :: {initialised,
        HLZ,
        gleam@option:option(gleam@erlang@process:selector(HMA)),
        HMB}.

-type message(HMC) :: {text, binary()} | {binary, bitstring()} | {user, HMC}.

-opaque connection() :: {connection,
        collie@internal@socket:transport(),
        collie@internal@socket:socket(),
        websocks:context()}.

-type socket_reason() :: closed |
    timeout |
    badarg |
    terminated |
    eaddrinuse |
    eaddrnotavail |
    eafnosupport |
    ealready |
    econnaborted |
    econnrefused |
    econnreset |
    edestaddrreq |
    ehostdown |
    ehostunreach |
    einprogress |
    eisconn |
    emsgsize |
    enetdown |
    enetunreach |
    enopkg |
    enoprotoopt |
    enotconn |
    enotty |
    enotsock |
    eproto |
    eprotonosupport |
    eprototype |
    esocktnosupport |
    etimedout |
    ewouldblock |
    exbadport |
    exbadseq.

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

-type limits() :: {limits, integer(), integer()}.

-opaque builder(HMD, HME, HMF, HMG) :: {builder,
        gleam@http@request:request(HMD),
        gleam@option:option(gleam@erlang@process:name(websocket_message(HMF))),
        integer(),
        limits(),
        fun((gleam@erlang@process:subject(websocket_message(HMF))) -> {ok,
                initialised(HME, HMF, HMG)} |
            {error, binary()}),
        fun((connection(), HME, message(HMF)) -> next(HME, HMF)),
        fun((HME, close_reason()) -> nil)}.

-type websocket_state(HMH, HMI) :: {websocket_state,
        connection(),
        HMH,
        websocks:context(),
        fun((connection(), HMH, message(HMI)) -> next(HMH, HMI)),
        fun((HMH, close_reason()) -> nil)}.

-opaque websocket_message(HMJ) :: {packet, bitstring()} |
    {user_message, HMJ} |
    passive |
    {socket_error, collie@internal@socket:socket_reason()} |
    close.

-type select_record() :: tcp |
    ssl |
    tcp_closed |
    ssl_closed |
    tcp_passive |
    ssl_passive |
    tcp_error |
    ssl_error.

-type resolve_state(HMK, HML) :: {resolve_state,
        connection(),
        fun((connection(), HMK, message(HML)) -> next(HMK, HML)),
        next(HMK, HML),
        gleam@option:option(close_reason())}.

-file("src/collie.gleam", 135).
?DOC(" Instructs WebSocket connection to continue processing.\n").
-spec continue(HMM) -> next(HMM, any()).
continue(State) ->
    {continue, State, none}.

-file("src/collie.gleam", 142).
?DOC(
    " Instructs WebSocket connection to continue processing, with selector for\n"
    " custom messages. New selector replaces any existing one that was previously\n"
    " given.\n"
).
-spec continue_with_selector(HMQ, gleam@erlang@process:selector(HMR)) -> next(HMQ, HMR).
continue_with_selector(State, Selector) ->
    {continue, State, {some, Selector}}.

-file("src/collie.gleam", 150).
?DOC(" Instructs WebSocket connection to stop.\n").
-spec stop() -> next(any(), any()).
stop() ->
    normal_stop.

-file("src/collie.gleam", 155).
?DOC(" Instructs WebSocket connection to stop with abnormal reason.\n").
-spec stop_abnormal(binary()) -> next(any(), any()).
stop_abnormal(Reason) ->
    {abnormal_stop, Reason}.

-file("src/collie.gleam", 174).
?DOC(
    " Takes the post-initialisation state. This state will be passed to the\n"
    " `on_message` callback each time the message is received.\n"
).
-spec initialised(HND) -> initialised(HND, any(), nil).
initialised(State) ->
    {initialised, State, none, nil}.

-file("src/collie.gleam", 179).
?DOC(" Adds a selector to receive messages with.\n").
-spec selecting(
    initialised(HNI, any(), HNK),
    gleam@erlang@process:selector(HNO)
) -> initialised(HNI, HNO, HNK).
selecting(Initialised, Selector) ->
    {initialised,
        erlang:element(2, Initialised),
        {some, Selector},
        erlang:element(4, Initialised)}.

-file("src/collie.gleam", 187).
?DOC(" Adds the data to return to the parent process.\n").
-spec returning(initialised(HNT, HNU, any()), HNZ) -> initialised(HNT, HNU, HNZ).
returning(Initialised, Return) ->
    {initialised,
        erlang:element(2, Initialised),
        erlang:element(3, Initialised),
        Return}.

-file("src/collie.gleam", 282).
-spec to_socket_reason(collie@internal@socket:socket_reason()) -> socket_reason().
to_socket_reason(Reason) ->
    case Reason of
        closed ->
            closed;

        timeout ->
            timeout;

        badarg ->
            badarg;

        terminated ->
            terminated;

        eaddrinuse ->
            eaddrinuse;

        eaddrnotavail ->
            eaddrnotavail;

        eafnosupport ->
            eafnosupport;

        ealready ->
            ealready;

        econnaborted ->
            econnaborted;

        econnrefused ->
            econnrefused;

        econnreset ->
            econnreset;

        edestaddrreq ->
            edestaddrreq;

        ehostdown ->
            ehostdown;

        ehostunreach ->
            ehostunreach;

        einprogress ->
            einprogress;

        eisconn ->
            eisconn;

        emsgsize ->
            emsgsize;

        enetdown ->
            enetdown;

        enetunreach ->
            enetunreach;

        enopkg ->
            enopkg;

        enoprotoopt ->
            enoprotoopt;

        enotconn ->
            enotconn;

        enotty ->
            enotty;

        enotsock ->
            enotsock;

        eproto ->
            eproto;

        eprotonosupport ->
            eprotonosupport;

        eprototype ->
            eprototype;

        esocktnosupport ->
            esocktnosupport;

        etimedout ->
            etimedout;

        ewouldblock ->
            ewouldblock;

        exbadport ->
            exbadport;

        exbadseq ->
            exbadseq
    end.

-file("src/collie.gleam", 320).
?DOC(" Converts a socket error to a human-readable string.\n").
-spec socket_reason_to_string(socket_reason()) -> binary().
socket_reason_to_string(Reason) ->
    case Reason of
        closed ->
            <<"connection closed"/utf8>>;

        timeout ->
            <<"operation timed out"/utf8>>;

        badarg ->
            <<"bad argument"/utf8>>;

        terminated ->
            <<"process terminated"/utf8>>;

        eaddrinuse ->
            <<"address already in use"/utf8>>;

        eaddrnotavail ->
            <<"address not available"/utf8>>;

        eafnosupport ->
            <<"address family not supported"/utf8>>;

        ealready ->
            <<"operation already in progress"/utf8>>;

        econnaborted ->
            <<"connection aborted"/utf8>>;

        econnrefused ->
            <<"connection refused"/utf8>>;

        econnreset ->
            <<"connection reset by peer"/utf8>>;

        edestaddrreq ->
            <<"destination address required"/utf8>>;

        ehostdown ->
            <<"host is down"/utf8>>;

        ehostunreach ->
            <<"host is unreachable"/utf8>>;

        einprogress ->
            <<"operation in progress"/utf8>>;

        eisconn ->
            <<"already connected"/utf8>>;

        emsgsize ->
            <<"message too long"/utf8>>;

        enetdown ->
            <<"network is down"/utf8>>;

        enetunreach ->
            <<"network is unreachable"/utf8>>;

        enopkg ->
            <<"package not installed"/utf8>>;

        enoprotoopt ->
            <<"protocol not available"/utf8>>;

        enotconn ->
            <<"not connected"/utf8>>;

        enotty ->
            <<"inappropriate ioctl for device"/utf8>>;

        enotsock ->
            <<"not a socket"/utf8>>;

        eproto ->
            <<"protocol error"/utf8>>;

        eprotonosupport ->
            <<"protocol not supported"/utf8>>;

        eprototype ->
            <<"wrong protocol type for socket"/utf8>>;

        esocktnosupport ->
            <<"socket type not supported"/utf8>>;

        etimedout ->
            <<"connection timed out"/utf8>>;

        ewouldblock ->
            <<"operation would block"/utf8>>;

        exbadport ->
            <<"bad port"/utf8>>;

        exbadseq ->
            <<"bad sequence"/utf8>>
    end.

-file("src/collie.gleam", 402).
-spec to_close_code(websocks:close_code()) -> close_code().
to_close_code(Code) ->
    case Code of
        normal_closure ->
            normal_closure;

        going_away ->
            going_away;

        protocol_error ->
            protocol_error;

        unsupported_data ->
            unsupported_data;

        invalid_payload_data ->
            invalid_payload_data;

        policy_violation ->
            policy_violation;

        message_too_big ->
            message_too_big;

        mandatory_extension ->
            mandatory_extension;

        internal_error ->
            internal_error;

        service_restart ->
            service_restart;

        try_again_later ->
            try_again_later;

        bad_gateway ->
            bad_gateway;

        {application_code, Code@1} ->
            {application_code, Code@1}
    end.

-file("src/collie.gleam", 420).
-spec to_internal_close_code(close_code()) -> websocks:close_code().
to_internal_close_code(Code) ->
    case Code of
        normal_closure ->
            normal_closure;

        going_away ->
            going_away;

        protocol_error ->
            protocol_error;

        unsupported_data ->
            unsupported_data;

        invalid_payload_data ->
            invalid_payload_data;

        policy_violation ->
            policy_violation;

        message_too_big ->
            message_too_big;

        mandatory_extension ->
            mandatory_extension;

        internal_error ->
            internal_error;

        service_restart ->
            service_restart;

        try_again_later ->
            try_again_later;

        bad_gateway ->
            bad_gateway;

        {application_code, Code@1} ->
            {application_code, Code@1}
    end.

-file("src/collie.gleam", 438).
-spec to_close_reason(websocks:close_reason()) -> close_reason().
to_close_reason(Reason) ->
    case Reason of
        no_close_reason ->
            no_close_reason;

        {close_reason, Code, Reason@1} ->
            {close_reason, to_close_code(Code), Reason@1}
    end.

-file("src/collie.gleam", 446).
-spec to_internal_close_reason(close_reason()) -> websocks:close_reason().
to_internal_close_reason(Reason) ->
    case Reason of
        no_close_reason ->
            no_close_reason;

        {close_reason, Code, Reason@1} ->
            {close_reason, to_internal_close_code(Code), Reason@1}
    end.

-file("src/collie.gleam", 455).
?DOC(" Converts a close code to a human-readable string.\n").
-spec close_code_to_string(close_code()) -> binary().
close_code_to_string(Code) ->
    case Code of
        normal_closure ->
            <<"normal closure"/utf8>>;

        going_away ->
            <<"going away"/utf8>>;

        protocol_error ->
            <<"protocol error"/utf8>>;

        unsupported_data ->
            <<"unsupported data"/utf8>>;

        invalid_payload_data ->
            <<"invalid payload data"/utf8>>;

        policy_violation ->
            <<"policy violation"/utf8>>;

        message_too_big ->
            <<"message too big"/utf8>>;

        mandatory_extension ->
            <<"mandatory extension"/utf8>>;

        internal_error ->
            <<"internal error"/utf8>>;

        service_restart ->
            <<"service restart"/utf8>>;

        try_again_later ->
            <<"try again later"/utf8>>;

        bad_gateway ->
            <<"bad gateway"/utf8>>;

        {application_code, Code@1} ->
            <<"application close code "/utf8,
                (erlang:integer_to_binary(Code@1))/binary>>
    end.

-file("src/collie.gleam", 474).
?DOC(" Converts a close reason to a human-readable string.\n").
-spec close_reason_to_string(close_reason()) -> binary().
close_reason_to_string(Reason) ->
    case Reason of
        no_close_reason ->
            <<"no close reason"/utf8>>;

        {close_reason, Code, <<""/utf8>>} ->
            close_code_to_string(Code);

        {close_reason, Code@1, Reason@1} ->
            <<<<(close_code_to_string(Code@1))/binary, ": "/utf8>>/binary,
                Reason@1/binary>>
    end.

-file("src/collie.gleam", 520).
?DOC(
    " Creates a new builder to set up WebSocket client with default configuration\n"
    " without a custom initialiser. Use `new_with_initialiser` to create a builder\n"
    " with some initialisation logic that runs before the client starts handling\n"
    " messages.\n"
).
-spec new(gleam@http@request:request(HOD), HOF) -> builder(HOD, HOF, HOG, gleam@erlang@process:subject(websocket_message(HOG))).
new(Request, State) ->
    {builder,
        Request,
        none,
        5000,
        {limits, 16777216, 67108864},
        fun(Self) -> _pipe = initialised(State),
            _pipe@1 = returning(_pipe, Self),
            {ok, _pipe@1} end,
        fun(_, State@1, _) -> continue(State@1) end,
        fun(_, _) -> nil end}.

-file("src/collie.gleam", 544).
?DOC(
    " Creates a new builder to set up WebSocket client with a custom initialiser\n"
    " that runs before the client starts handling messages.\n"
    "\n"
    " The actor's default subject is passed to the initialiser function. You can\n"
    " use it to send custom messages via `to_user_message` or ignore it\n"
    " completely.\n"
    "\n"
    " If a custom selector is given using the `selecting` function, this expands\n"
    " the default selector to handle custom messages.\n"
).
-spec new_with_initialiser(
    gleam@http@request:request(HON),
    fun((gleam@erlang@process:subject(websocket_message(HOP))) -> {ok,
            initialised(HOS, HOP, HOT)} |
        {error, binary()})
) -> builder(HON, HOS, HOP, HOT).
new_with_initialiser(Request, Initialise) ->
    {builder,
        Request,
        none,
        5000,
        {limits, 16777216, 67108864},
        Initialise,
        fun(_, State, _) -> continue(State) end,
        fun(_, _) -> nil end}.

-file("src/collie.gleam", 563).
?DOC(
    " Sets the maximum amount of time for the handshake to happen in milliseconds.\n"
    " The initialiser function also has `timeout + 1000` milliseconds to run.\n"
    " Default value is `5000`.\n"
).
-spec with_connection_timeout(builder(HPD, HPE, HPF, HPG), integer()) -> builder(HPD, HPE, HPF, HPG).
with_connection_timeout(Builder, Connection_timeout) ->
    {builder,
        erlang:element(2, Builder),
        erlang:element(3, Builder),
        Connection_timeout,
        erlang:element(5, Builder),
        erlang:element(6, Builder),
        erlang:element(7, Builder),
        erlang:element(8, Builder)}.

-file("src/collie.gleam", 573).
?DOC(
    " Sets the caps on how much data a single frame and a single reassembled\n"
    " message may hold. A server that exceeds them closes the connection with\n"
    " `MessageTooBig`. Defaults to `default_limits`.\n"
).
-spec with_limits(builder(HPP, HPQ, HPR, HPS), limits()) -> builder(HPP, HPQ, HPR, HPS).
with_limits(Builder, Limits) ->
    {builder,
        erlang:element(2, Builder),
        erlang:element(3, Builder),
        erlang:element(4, Builder),
        Limits,
        erlang:element(6, Builder),
        erlang:element(7, Builder),
        erlang:element(8, Builder)}.

-file("src/collie.gleam", 582).
?DOC(
    " Provides a name for the client actor to be registered, enabling it to\n"
    " receive messages via a named subject.\n"
).
-spec named(
    builder(HQB, HQC, HQD, HQE),
    gleam@erlang@process:name(websocket_message(HQD))
) -> builder(HQB, HQC, HQD, HQE).
named(Builder, Name) ->
    {builder,
        erlang:element(2, Builder),
        {some, Name},
        erlang:element(4, Builder),
        erlang:element(5, Builder),
        erlang:element(6, Builder),
        erlang:element(7, Builder),
        erlang:element(8, Builder)}.

-file("src/collie.gleam", 592).
?DOC(
    " Sets the message handler for the client. The callback function will be\n"
    " called each time the client receives a message. It must return an\n"
    " instruction on how the WebSocket connection should proceed.\n"
).
-spec on_message(
    builder(HQP, HQQ, HQR, HQS),
    fun((connection(), HQQ, message(HQR)) -> next(HQQ, HQR))
) -> builder(HQP, HQQ, HQR, HQS).
on_message(Builder, Handler) ->
    {builder,
        erlang:element(2, Builder),
        erlang:element(3, Builder),
        erlang:element(4, Builder),
        erlang:element(5, Builder),
        erlang:element(6, Builder),
        Handler,
        erlang:element(8, Builder)}.

-file("src/collie.gleam", 601).
?DOC(
    " Sets the handler that is called when the connection is closed. The callback\n"
    " accepts the last value for the state and the closing reason.\n"
).
-spec on_close(builder(HRE, HRF, HRG, HRH), fun((HRF, close_reason()) -> nil)) -> builder(HRE, HRF, HRG, HRH).
on_close(Builder, On_close) ->
    {builder,
        erlang:element(2, Builder),
        erlang:element(3, Builder),
        erlang:element(4, Builder),
        erlang:element(5, Builder),
        erlang:element(6, Builder),
        erlang:element(7, Builder),
        On_close}.

-file("src/collie.gleam", 631).
?DOC(
    " Maps custom message to the `WebsocketMessage` opaque type, allowing to send\n"
    " custom messages to the client's process.\n"
).
-spec to_user_message(HRQ) -> websocket_message(HRQ).
to_user_message(Message) ->
    {user_message, Message}.

-file("src/collie.gleam", 635).
-spec create_socket_selector(
    gleam@erlang@process:subject(websocket_message(HRS)),
    gleam@option:option(gleam@erlang@process:selector(HRS))
) -> gleam@erlang@process:selector(websocket_message(HRS)).
create_socket_selector(Self, User) ->
    Selector = begin
        _pipe = gleam_erlang_ffi:new_selector(),
        _pipe@1 = gleam@erlang@process:select(_pipe, Self),
        _pipe@2 = gleam@erlang@process:select_record(
            _pipe@1,
            tcp,
            2,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@3 = gleam@erlang@process:select_record(
            _pipe@2,
            ssl,
            2,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@4 = gleam@erlang@process:select_record(
            _pipe@3,
            tcp_closed,
            1,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@5 = gleam@erlang@process:select_record(
            _pipe@4,
            ssl_closed,
            1,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@6 = gleam@erlang@process:select_record(
            _pipe@5,
            tcp_passive,
            1,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@7 = gleam@erlang@process:select_record(
            _pipe@6,
            ssl_passive,
            1,
            fun collie_ffi:coerce_socket_message/1
        ),
        _pipe@8 = gleam@erlang@process:select_record(
            _pipe@7,
            tcp_error,
            2,
            fun collie_ffi:coerce_socket_message/1
        ),
        gleam@erlang@process:select_record(
            _pipe@8,
            ssl_error,
            2,
            fun collie_ffi:coerce_socket_message/1
        )
    end,
    case User of
        {some, User@1} ->
            _pipe@9 = gleam_erlang_ffi:map_selector(
                User@1,
                fun(Field@0) -> {user_message, Field@0} end
            ),
            gleam_erlang_ffi:merge_selector(_pipe@9, Selector);

        none ->
            Selector
    end.

-file("src/collie.gleam", 1017).
-spec handle_close(
    websocket_state(any(), any()),
    close_reason(),
    gleam@option:option(binary())
) -> gleam@otp@actor:next(any(), any()).
handle_close(State, Reason, Abnormal) ->
    Stop = case Abnormal of
        {some, Reason@1} ->
            logging:log(
                warning,
                <<"Closing connection abnormally: "/utf8, Reason@1/binary>>
            ),
            gleam@otp@actor:stop_abnormal(Reason@1);

        none ->
            logging:log(
                debug,
                <<"Closing connection: "/utf8,
                    (close_reason_to_string(Reason))/binary>>
            ),
            gleam@otp@actor:stop()
    end,
    websocks:close_context(erlang:element(4, State)),
    (erlang:element(6, State))(erlang:element(3, State), Reason),
    Stop.

-file("src/collie.gleam", 988).
-spec resolve_next(resolve_state(HVL, HVM), websocket_state(HVL, HVM)) -> gleam@otp@actor:next(websocket_state(HVL, HVM), websocket_message(HVM)).
resolve_next(Resolved, State) ->
    case erlang:element(4, Resolved) of
        {continue, User, Selector} ->
            Next = gleam@otp@actor:continue(
                {websocket_state,
                    erlang:element(2, State),
                    User,
                    erlang:element(4, State),
                    erlang:element(5, State),
                    erlang:element(6, State)}
            ),
            case Selector of
                {some, Selector@1} ->
                    _pipe = gleam_erlang_ffi:map_selector(
                        Selector@1,
                        fun(Field@0) -> {user_message, Field@0} end
                    ),
                    gleam@otp@actor:with_selector(Next, _pipe);

                none ->
                    Next
            end;

        normal_stop ->
            Reason = gleam@option:unwrap(
                erlang:element(5, Resolved),
                no_close_reason
            ),
            handle_close(State, Reason, none);

        {abnormal_stop, Reason_string} ->
            Reason@1 = gleam@option:unwrap(
                erlang:element(5, Resolved),
                {close_reason, internal_error, Reason_string}
            ),
            handle_close(State, Reason@1, {some, Reason_string})
    end.

-file("src/collie.gleam", 888).
-spec new_resolve_state(websocket_state(HUG, HUH)) -> resolve_state(HUG, HUH).
new_resolve_state(State) ->
    {resolve_state,
        erlang:element(2, State),
        erlang:element(5, State),
        {continue, erlang:element(3, State), none},
        none}.

-file("src/collie.gleam", 1113).
-spec call_handler(resolve_state(HWI, HWJ), message(HWJ)) -> resolve_state(HWI, HWJ).
call_handler(State, Message) ->
    {User_state@1, Selector@1} = case erlang:element(4, State) of
        {continue, User_state, Selector} -> {User_state, Selector};
        _assert_fail ->
            erlang:error(#{gleam_error => let_assert,
                        message => <<"Pattern match failed, no pattern matched the value."/utf8>>,
                        file => <<?FILEPATH/utf8>>,
                        module => <<"collie"/utf8>>,
                        function => <<"call_handler"/utf8>>,
                        line => 1117,
                        value => _assert_fail,
                        start => 35131,
                        'end' => 35185,
                        pattern_start => 35142,
                        pattern_end => 35172})
    end,
    Call = exception_ffi:rescue(
        fun() ->
            (erlang:element(3, State))(
                erlang:element(2, State),
                User_state@1,
                Message
            )
        end
    ),
    case Call of
        {ok, {continue, User_state@2, New_selector}} ->
            Selector@2 = gleam@option:'or'(New_selector, Selector@1),
            {resolve_state,
                erlang:element(2, State),
                erlang:element(3, State),
                {continue, User_state@2, Selector@2},
                erlang:element(5, State)};

        {ok, normal_stop} ->
            {resolve_state,
                erlang:element(2, State),
                erlang:element(3, State),
                normal_stop,
                erlang:element(5, State)};

        {ok, {abnormal_stop, Reason}} ->
            {resolve_state,
                erlang:element(2, State),
                erlang:element(3, State),
                {abnormal_stop, Reason},
                erlang:element(5, State)};

        {error, Exception} ->
            Reason@1 = case Exception of
                {errored, _} ->
                    <<"An error was raised in the handler. This can be caused by calling the erlang:error/1 function, or some other runtime error."/utf8>>;

                {thrown, _} ->
                    <<"A value was thrown in the handler. This can be caused by calling the erlang:throw/1 function."/utf8>>;

                {exited, _} ->
                    <<"A process exited in the handler. This can be caused by calling the erlang:exit/1 function."/utf8>>
            end,
            logging:log(error, <<"Handler exception: "/utf8, Reason@1/binary>>),
            Next = {abnormal_stop, Reason@1},
            Reason@2 = {some, {close_reason, internal_error, Reason@1}},
            {resolve_state,
                erlang:element(2, State),
                erlang:element(3, State),
                Next,
                Reason@2}
    end.

-file("src/collie.gleam", 980).
-spec with_context(websocket_state(HVF, HVG), websocks:context()) -> websocket_state(HVF, HVG).
with_context(State, Context) ->
    Conn = begin
        _record = erlang:element(2, State),
        {connection,
            erlang:element(2, _record),
            erlang:element(3, _record),
            Context}
    end,
    {websocket_state,
        Conn,
        erlang:element(3, State),
        Context,
        erlang:element(5, State),
        erlang:element(6, State)}.

-file("src/collie.gleam", 1042).
-spec handle_frame(
    resolve_state(HWC, HWD),
    websocks:context(),
    websocks:frame()
) -> resolve_state(HWC, HWD).
handle_frame(State, Context, Frame) ->
    Conn = begin
        _record = erlang:element(2, State),
        {connection,
            erlang:element(2, _record),
            erlang:element(3, _record),
            Context}
    end,
    State@1 = {resolve_state,
        Conn,
        erlang:element(3, State),
        erlang:element(4, State),
        erlang:element(5, State)},
    case Frame of
        {control, {ping, Payload}} ->
            logging:log(debug, <<"Received ping frame"/utf8>>),
            Pong = begin
                _pipe = websocks:encode_pong_frame(
                    Payload,
                    {some, crypto:strong_rand_bytes(4)}
                ),
                gleam@bytes_tree:from_bit_array(_pipe)
            end,
            case collie@internal@socket:send(
                erlang:element(2, erlang:element(2, State@1)),
                erlang:element(3, erlang:element(2, State@1)),
                Pong
            ) of
                {ok, nil} ->
                    logging:log(debug, <<"Sent pong frame"/utf8>>),
                    State@1;

                {error, Reason} ->
                    Reason@1 = <<"failed to send pong: "/utf8,
                        (collie@internal@socket:reason_to_string(Reason))/binary>>,
                    logging:log(error, Reason@1),
                    Next = {abnormal_stop, Reason@1},
                    Reason@2 = {some, {close_reason, internal_error, Reason@1}},
                    {resolve_state,
                        erlang:element(2, State@1),
                        erlang:element(3, State@1),
                        Next,
                        Reason@2}
            end;

        {control, {close, Reason@3}} ->
            logging:log(
                debug,
                <<"Received close frame: "/utf8,
                    (close_reason_to_string(to_close_reason(Reason@3)))/binary>>
            ),
            _ = begin
                _pipe@1 = websocks:encode_close_frame(
                    Reason@3,
                    {some, crypto:strong_rand_bytes(4)}
                ),
                _pipe@2 = gleam@bytes_tree:from_bit_array(_pipe@1),
                collie@internal@socket:send(
                    erlang:element(2, erlang:element(2, State@1)),
                    erlang:element(3, erlang:element(2, State@1)),
                    _pipe@2
                )
            end,
            Reason@4 = {some, to_close_reason(Reason@3)},
            {resolve_state,
                erlang:element(2, State@1),
                erlang:element(3, State@1),
                normal_stop,
                Reason@4};

        {control, {pong, _}} ->
            logging:log(debug, <<"Received pong frame"/utf8>>),
            State@1;

        {text, Payload@1} ->
            call_handler(State@1, {text, gleam_stdlib:identity(Payload@1)});

        {binary, Payload@2} ->
            call_handler(State@1, {binary, Payload@2});

        {continuation, _} ->
            State@1
    end.

-file("src/collie.gleam", 907).
-spec drain_frames(
    websocks:context(),
    websocket_state(HUU, HUV),
    resolve_state(HUU, HUV)
) -> gleam@otp@actor:next(websocket_state(HUU, HUV), websocket_message(HUV)).
drain_frames(Context, State, Resolved) ->
    case websocks:next_frame(Context) of
        {ok, {more_data, Context@1}} ->
            resolve_next(Resolved, with_context(State, Context@1));

        {ok, {decoded, Frame, Context@2}} ->
            Resolved@1 = handle_frame(Resolved, Context@2, Frame),
            case erlang:element(4, Resolved@1) of
                {continue, _, _} ->
                    drain_frames(Context@2, State, Resolved@1);

                normal_stop ->
                    resolve_next(Resolved@1, with_context(State, Context@2));

                {abnormal_stop, _} ->
                    resolve_next(Resolved@1, with_context(State, Context@2))
            end;

        {error, Violation} ->
            {Code, Reason} = case Violation of
                {decode_failed, invalid_frame} ->
                    {protocol_error, <<"Malformed wire format"/utf8>>};

                {decode_failed, {frame_too_large, Length, Limit}} ->
                    {message_too_big,
                        <<<<<<"Frame declares "/utf8,
                                    (erlang:integer_to_binary(Length))/binary>>/binary,
                                " bytes, over the limit of "/utf8>>/binary,
                            (erlang:integer_to_binary(Limit))/binary>>};

                {decode_failed, {not_enough_data, _}} ->
                    erlang:error(#{gleam_error => panic,
                            message => <<"Unreachable branch for `next_frame`!"/utf8>>,
                            file => <<?FILEPATH/utf8>>,
                            module => <<"collie"/utf8>>,
                            function => <<"drain_frames"/utf8>>,
                            line => 939});

                {resolve_failed, not_utf8} ->
                    {invalid_payload_data,
                        <<"Text frame payload isn't valid UTF-8"/utf8>>};

                {resolve_failed, orphaned_continuation} ->
                    {protocol_error,
                        <<"Continuation frame without a preceding fragmented start"/utf8>>};

                {resolve_failed, fragmentation_interrupted} ->
                    {protocol_error,
                        <<"Complete text/binary frame received mid-fragmentation"/utf8>>};

                {resolve_failed, concurrent_fragmentation} ->
                    {protocol_error,
                        <<"New fragmented frame started while another is in progress"/utf8>>};

                {resolve_failed, {message_too_large, Size, Limit@1}} ->
                    {message_too_big,
                        <<<<<<"Message accumulated "/utf8,
                                    (erlang:integer_to_binary(Size))/binary>>/binary,
                                " bytes, over the limit of "/utf8>>/binary,
                            (erlang:integer_to_binary(Limit@1))/binary>>};

                {resolve_failed, decompression_failed} ->
                    {protocol_error,
                        <<"Payload isn't a valid deflate stream, or inflates past the message limit"/utf8>>}
            end,
            logging:log(warning, <<"Protocol violation: "/utf8, Reason/binary>>),
            handle_close(
                with_context(State, Context),
                {close_reason, Code, Reason},
                {some, Reason}
            )
    end.

-file("src/collie.gleam", 897).
-spec handle_packet(bitstring(), websocket_state(HUL, HUM)) -> gleam@otp@actor:next(websocket_state(HUL, HUM), websocket_message(HUM)).
handle_packet(Data, State) ->
    _pipe = websocks:push_data(erlang:element(4, State), Data),
    drain_frames(_pipe, State, new_resolve_state(State)).

-file("src/collie.gleam", 838).
-spec handle_message(websocket_state(HTW, HTX), websocket_message(HTX)) -> gleam@otp@actor:next(websocket_state(HTW, HTX), websocket_message(HTX)).
handle_message(State, Message) ->
    case Message of
        {packet, Data} ->
            handle_packet(Data, State);

        {user_message, Message@1} ->
            logging:log(debug, <<"Received user message from selector"/utf8>>),
            Resolved = call_handler(new_resolve_state(State), {user, Message@1}),
            resolve_next(Resolved, State);

        passive ->
            Options = collie@internal@socket:set_opts(
                erlang:element(2, erlang:element(2, State)),
                erlang:element(3, erlang:element(2, State)),
                [{active_mode, {count, 100}}]
            ),
            case Options of
                {ok, nil} ->
                    gleam@otp@actor:continue(State);

                {error, Reason} ->
                    Reason@1 = collie@internal@socket:reason_to_string(Reason),
                    logging:log(
                        error,
                        <<"Failed to set socket options: "/utf8,
                            Reason@1/binary>>
                    ),
                    _pipe = {close_reason, internal_error, Reason@1},
                    handle_close(State, _pipe, {some, Reason@1})
            end;

        {socket_error, Reason@2} ->
            Reason@3 = collie@internal@socket:reason_to_string(Reason@2),
            logging:log(error, <<"Socket error: "/utf8, Reason@3/binary>>),
            _pipe@1 = {close_reason, internal_error, Reason@3},
            handle_close(State, _pipe@1, {some, Reason@3});

        close ->
            logging:log(debug, <<"Socket closed by remote peer"/utf8>>),
            handle_close(State, no_close_reason, none)
    end.

-file("src/collie.gleam", 822).
-spec unwrap_socket(
    {ok, HTO} | {error, collie@internal@socket:socket_reason()},
    fun((HTO) -> {ok, HTR} | {error, binary()})
) -> {ok, HTR} | {error, binary()}.
unwrap_socket(Result, Handle_return) ->
    case Result of
        {ok, Return} ->
            Handle_return(Return);

        {error, Reason} ->
            Message = <<"Websocket handshake failed due to socket: "/utf8,
                (collie@internal@socket:reason_to_string(Reason))/binary>>,
            logging:log(error, Message),
            {error, Message}
    end.

-file("src/collie.gleam", 766).
-spec handshake(
    gleam@http@request:request(any()),
    integer(),
    collie@internal@socket:transport(),
    fun(({gleam@http@response:response(bitstring()),
        collie@internal@socket:socket(),
        bitstring()}) -> {ok, HTJ} | {error, binary()})
) -> {ok, HTJ} | {error, binary()}.
handshake(Request, Connection_timeout, Transport, Handle_response) ->
    {Options, Default_port} = case Transport of
        ssl ->
            {[{cacerts, public_key:cacerts_get()},
                    {customize_hostname_check, collie_ffi:custom_sni_matcher()}],
                443};

        tcp ->
            {[], 80}
    end,
    unwrap_socket(
        collie@internal@socket:connect(
            Transport,
            unicode:characters_to_list(erlang:element(6, Request)),
            gleam@option:unwrap(erlang:element(7, Request), Default_port),
            lists:append(
                [{active_mode, passive},
                    {mode, binary},
                    {send_timeout, 30000},
                    {send_timeout_close, true},
                    {reuseaddr, true},
                    {nodelay, true}],
                Options
            ),
            Connection_timeout
        ),
        fun(Socket) ->
            Data = collie@internal@http:construct_upgrade(Request),
            unwrap_socket(
                collie@internal@socket:send(Transport, Socket, Data),
                fun(_) ->
                    case collie@internal@http:decode_response(
                        Transport,
                        Socket,
                        Connection_timeout
                    ) of
                        {ok, {Response, Remaining}} ->
                            case erlang:element(2, Response) of
                                101 ->
                                    Handle_response(
                                        {Response, Socket, Remaining}
                                    );

                                Status ->
                                    Message = <<"WebSocket handshake failed with status "/utf8,
                                        (erlang:integer_to_binary(Status))/binary>>,
                                    logging:log(error, Message),
                                    {error, Message}
                            end;

                        {error, {socket_failed, Reason}} ->
                            Message@1 = <<"WebSocket handshake failed due to socket: "/utf8,
                                (collie@internal@socket:reason_to_string(Reason))/binary>>,
                            logging:log(error, Message@1),
                            {error, Message@1};

                        {error, malformed_request} ->
                            Message@2 = <<"WebSocket handshake failed due to malformed request"/utf8>>,
                            logging:log(error, Message@2),
                            {error, Message@2}
                    end
                end
            )
        end
    ).

-file("src/collie.gleam", 676).
?DOC(" Starts the WebSocket connection with the provided configurations.\n").
-spec start(builder(any(), any(), any(), HSE)) -> {ok,
        gleam@otp@actor:started(HSE)} |
    {error, gleam@otp@actor:start_error()}.
start(Builder) ->
    Transport = case erlang:element(5, erlang:element(2, Builder)) of
        https ->
            ssl;

        http ->
            tcp
    end,
    Actor = begin
        _pipe@6 = gleam@otp@actor:new_with_initialiser(
            erlang:element(4, Builder) + 1000,
            fun(Self) ->
                handshake(
                    erlang:element(2, Builder),
                    erlang:element(4, Builder),
                    Transport,
                    fun(_use0) ->
                        {Response, Socket, Remaining} = _use0,
                        logging:log(
                            debug,
                            <<"WebSocket handshake completed successfully"/utf8>>
                        ),
                        case Remaining of
                            <<>> ->
                                nil;

                            Remaining@1 ->
                                gleam@otp@actor:send(
                                    Self,
                                    {packet, Remaining@1}
                                )
                        end,
                        unwrap_socket(
                            collie@internal@socket:set_opts(
                                Transport,
                                Socket,
                                [{active_mode, {count, 100}}]
                            ),
                            fun(_) ->
                                Extensions = begin
                                    _pipe = gleam@http@response:get_header(
                                        Response,
                                        <<"sec-websocket-extensions"/utf8>>
                                    ),
                                    gleam@result:unwrap(_pipe, <<""/utf8>>)
                                end,
                                logging:log(
                                    debug,
                                    <<"Calling initialiser function"/utf8>>
                                ),
                                gleam@result:'try'(
                                    (erlang:element(6, Builder))(Self),
                                    fun(_use0@1) ->
                                        {initialised, State, Selector, Return} = _use0@1,
                                        logging:log(
                                            debug,
                                            <<"Initialiser returned successfully"/utf8>>
                                        ),
                                        Compression = case websocks:has_deflate(
                                            Extensions
                                        ) of
                                            true ->
                                                logging:log(
                                                    debug,
                                                    <<"Using permessage-deflate for the WebSocket connection"/utf8>>
                                                ),
                                                {some,
                                                    websocks:get_compression_extensions(
                                                        Extensions
                                                    )};

                                            false ->
                                                none
                                        end,
                                        {limits,
                                            Max_frame_size,
                                            Max_message_size} = erlang:element(
                                            5,
                                            Builder
                                        ),
                                        Context = begin
                                            _pipe@1 = websocks:create_context(
                                                Compression,
                                                client
                                            ),
                                            websocks:with_limits(
                                                _pipe@1,
                                                {limits,
                                                    Max_frame_size,
                                                    Max_message_size}
                                            )
                                        end,
                                        _pipe@2 = {websocket_state,
                                            {connection,
                                                Transport,
                                                Socket,
                                                Context},
                                            State,
                                            Context,
                                            erlang:element(7, Builder),
                                            erlang:element(8, Builder)},
                                        _pipe@3 = gleam@otp@actor:initialised(
                                            _pipe@2
                                        ),
                                        _pipe@4 = gleam@otp@actor:selecting(
                                            _pipe@3,
                                            create_socket_selector(
                                                Self,
                                                Selector
                                            )
                                        ),
                                        _pipe@5 = gleam@otp@actor:returning(
                                            _pipe@4,
                                            Return
                                        ),
                                        {ok, _pipe@5}
                                    end
                                )
                            end
                        )
                    end
                )
            end
        ),
        gleam@otp@actor:on_message(_pipe@6, fun handle_message/2)
    end,
    Actor@1 = case erlang:element(3, Builder) of
        {some, Name} ->
            gleam@otp@actor:named(Actor, Name);

        none ->
            Actor
    end,
    gleam@otp@actor:start(Actor@1).

-file("src/collie.gleam", 752).
?DOC(" Returns a child specification for use in a supervision tree.\n").
-spec supervised(builder(any(), any(), any(), HSP)) -> gleam@otp@supervision:child_specification(HSP).
supervised(Builder) ->
    gleam@otp@supervision:worker(fun() -> start(Builder) end).

-file("src/collie.gleam", 760).
?DOC(
    " Returns a factory supervisor builder for dynamically starting WebSocket \n"
    " connections.\n"
).
-spec factory(fun((HSV) -> builder(any(), any(), any(), HSZ))) -> gleam@otp@factory_supervisor:builder(HSV, HSZ).
factory(Build) ->
    gleam@otp@factory_supervisor:worker_child(
        fun(Args) -> start(Build(Args)) end
    ).

-file("src/collie.gleam", 1148).
?DOC(" Sends a ping frame to the WebSocket server.\n").
-spec send_ping(connection(), bitstring()) -> {ok, nil} |
    {error, socket_reason()}.
send_ping(Conn, Data) ->
    _pipe = {some, crypto:strong_rand_bytes(4)},
    _pipe@1 = websocks:encode_ping_frame(Data, _pipe),
    _pipe@2 = gleam@bytes_tree:from_bit_array(_pipe@1),
    _pipe@3 = collie@internal@socket:send(
        erlang:element(2, Conn),
        erlang:element(3, Conn),
        _pipe@2
    ),
    gleam@result:map_error(_pipe@3, fun to_socket_reason/1).

-file("src/collie.gleam", 1160).
?DOC(" Sends a text frame to the WebSocket server.\n").
-spec send_text_frame(connection(), binary()) -> {ok, nil} |
    {error, socket_reason()}.
send_text_frame(Conn, Text) ->
    _pipe = {some, crypto:strong_rand_bytes(4)},
    _pipe@1 = websocks:encode_text_frame(
        <<Text/binary>>,
        erlang:element(4, Conn),
        _pipe
    ),
    _pipe@2 = gleam@bytes_tree:from_bit_array(_pipe@1),
    _pipe@3 = collie@internal@socket:send(
        erlang:element(2, Conn),
        erlang:element(3, Conn),
        _pipe@2
    ),
    gleam@result:map_error(_pipe@3, fun to_socket_reason/1).

-file("src/collie.gleam", 1172).
?DOC(" Sends a binary frame to the WebSocket server.\n").
-spec send_binary_frame(connection(), bitstring()) -> {ok, nil} |
    {error, socket_reason()}.
send_binary_frame(Conn, Bits) ->
    _pipe = {some, crypto:strong_rand_bytes(4)},
    _pipe@1 = websocks:encode_binary_frame(Bits, erlang:element(4, Conn), _pipe),
    _pipe@2 = gleam@bytes_tree:from_bit_array(_pipe@1),
    _pipe@3 = collie@internal@socket:send(
        erlang:element(2, Conn),
        erlang:element(3, Conn),
        _pipe@2
    ),
    gleam@result:map_error(_pipe@3, fun to_socket_reason/1).

-file("src/collie.gleam", 1185).
?DOC(
    " Sends a close frame to the WebSocket server. Once called, no other frames \n"
    " can be sent on this connection. Stop the actor after calling this.\n"
).
-spec send_close_frame(connection(), close_reason()) -> {ok, nil} |
    {error, socket_reason()}.
send_close_frame(Conn, Reason) ->
    _pipe = websocks:encode_close_frame(
        to_internal_close_reason(Reason),
        {some, crypto:strong_rand_bytes(4)}
    ),
    _pipe@1 = gleam@bytes_tree:from_bit_array(_pipe),
    _pipe@2 = collie@internal@socket:send(
        erlang:element(2, Conn),
        erlang:element(3, Conn),
        _pipe@1
    ),
    gleam@result:map_error(_pipe@2, fun to_socket_reason/1).
