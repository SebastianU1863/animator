-module(lustre_dev_tools@dev@server).
-compile([no_auto_import, nowarn_unused_vars, nowarn_unused_function, nowarn_nomatch, inline]).
-define(FILEPATH, "src/lustre_dev_tools/dev/server.gleam").
-export([start/11]).
-export_type([context/0]).

-if(?OTP_RELEASE >= 27).
-define(MODULEDOC(Str), -moduledoc(Str)).
-define(DOC(Str), -doc(Str)).
-else.
-define(MODULEDOC(Str), -compile([])).
-define(DOC(Str), -compile([])).
-endif.

?MODULEDOC(false).

-type context() :: {context,
        lustre_dev_tools@project:project(),
        binary(),
        gleam@option:option(binary()),
        binary(),
        list(lustre_dev_tools@dev@proxy:proxy()),
        integer(),
        integer()}.

-file("src/lustre_dev_tools/dev/server.gleam", 136).
?DOC(false).
-spec handle_wisp_request(
    gleam@http@request:request(wisp@internal:connection()),
    context()
) -> gleam@http@response:response(wisp:body()).
handle_wisp_request(Request, Context) ->
    Request@1 = wisp:set_max_body_size(
        Request,
        (erlang:element(8, Context) * 1024) * 1024
    ),
    wisp:rescue_crashes(
        fun() ->
            wisp:handle_head(
                Request@1,
                fun(Request@2) ->
                    wisp:csrf_known_header_protection(
                        Request@2,
                        fun(Request@3) ->
                            wisp:serve_static(
                                Request@3,
                                <<"/.lustre"/utf8>>,
                                erlang:element(5, Context),
                                fun() ->
                                    wisp:serve_static(
                                        Request@3,
                                        <<"/"/utf8>>,
                                        filepath:join(
                                            erlang:element(
                                                4,
                                                erlang:element(2, Context)
                                            ),
                                            <<"build/dev/javascript"/utf8>>
                                        ),
                                        fun() ->
                                            wisp:serve_static(
                                                Request@3,
                                                <<"/"/utf8>>,
                                                erlang:element(
                                                    7,
                                                    erlang:element(2, Context)
                                                ),
                                                fun() ->
                                                    lustre_dev_tools@dev@proxy:handle(
                                                        Request@3,
                                                        erlang:element(
                                                            6,
                                                            Context
                                                        ),
                                                        erlang:element(
                                                            7,
                                                            Context
                                                        ),
                                                        fun() ->
                                                            case {erlang:element(
                                                                    2,
                                                                    Request@3
                                                                ),
                                                                filepath:extension(
                                                                    erlang:element(
                                                                        8,
                                                                        Request@3
                                                                    )
                                                                )} of
                                                                {get,
                                                                    {error, _}} ->
                                                                    _pipe = lustre_dev_tools@build@html:dev(
                                                                        erlang:element(
                                                                            2,
                                                                            Context
                                                                        ),
                                                                        erlang:element(
                                                                            3,
                                                                            Context
                                                                        ),
                                                                        erlang:element(
                                                                            4,
                                                                            Context
                                                                        )
                                                                    ),
                                                                    wisp:html_body(
                                                                        wisp:ok(
                                                                            
                                                                        ),
                                                                        _pipe
                                                                    );

                                                                {_, _} ->
                                                                    wisp:not_found(
                                                                        
                                                                    )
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
    ).

-file("src/lustre_dev_tools/dev/server.gleam", 98).
?DOC(false).
-spec print_start_message(binary(), integer(), gleam@http:scheme()) -> nil.
print_start_message(Host, Port, Scheme) ->
    Port@1 = erlang:integer_to_binary(Port),
    Scheme@1 = gleam@http:scheme_to_string(Scheme),
    gleam@bool:lazy_guard(
        Host /= <<"0.0.0.0"/utf8>>,
        fun() ->
            lustre_dev_tools@cli:success(
                <<<<<<<<<<"Server started on "/utf8, Scheme@1/binary>>/binary,
                                "://"/utf8>>/binary,
                            Host/binary>>/binary,
                        ":"/utf8>>/binary,
                    Port@1/binary>>,
                false
            )
        end,
        fun() ->
            Interfaces = server_ffi:network_interfaces(),
            gleam@bool:guard(
                gleam@list:is_empty(Interfaces),
                nil,
                fun() ->
                    lustre_dev_tools@cli:success(
                        <<<<<<"Server started on "/utf8, Scheme@1/binary>>/binary,
                                "://127.0.0.1:"/utf8>>/binary,
                            Port@1/binary>>,
                        false
                    ),
                    Message = <<"Server also accessible on:"/utf8>>,
                    Message@2 = begin
                        gleam@list:fold(
                            Interfaces,
                            Message,
                            fun(Message@1, _use1) ->
                                {Name, Ip} = _use1,
                                Ip@1 = {ip_v4,
                                    erlang:element(1, Ip),
                                    erlang:element(2, Ip),
                                    erlang:element(3, Ip),
                                    erlang:element(4, Ip)},
                                Host@1 = mist:ip_address_to_string(Ip@1),
                                <<<<<<<<<<<<<<<<Message@1/binary,
                                                                "\n     "/utf8>>/binary,
                                                            Scheme@1/binary>>/binary,
                                                        "://"/utf8>>/binary,
                                                    Host@1/binary>>/binary,
                                                ":"/utf8>>/binary,
                                            Port@1/binary>>/binary,
                                        "\t"/utf8>>/binary,
                                    (unicode:characters_to_binary(Name))/binary>>
                            end
                        )
                    end,
                    lustre_dev_tools@cli:info(Message@2, false)
                end
            )
        end
    ).

-file("src/lustre_dev_tools/dev/server.gleam", 49).
?DOC(false).
-spec start(
    lustre_dev_tools@project:project(),
    booklet:booklet(gleam@option:option(lustre_dev_tools@error:error())),
    group_registry:group_registry(lustre_dev_tools@dev@watcher:event()),
    list(lustre_dev_tools@dev@proxy:proxy()),
    binary(),
    gleam@option:option(binary()),
    binary(),
    integer(),
    gleam@option:option({binary(), binary()}),
    integer(),
    integer()
) -> {ok, gleam@otp@actor:started(gleam@otp@static_supervisor:supervisor())} |
    {error, lustre_dev_tools@error:error()}.
start(
    Project,
    Error,
    Watcher,
    Proxies,
    Entry,
    Tailwind_entry,
    Host,
    Port,
    Tls,
    Timeout,
    Max_body_size
) ->
    Priv@1 = case gleam_erlang_ffi:priv_directory(<<"lustre_dev_tools"/utf8>>) of
        {ok, Priv} -> Priv;
        _assert_fail ->
            erlang:error(#{gleam_error => let_assert,
                        message => <<"Pattern match failed, no pattern matched the value."/utf8>>,
                        file => <<?FILEPATH/utf8>>,
                        module => <<"lustre_dev_tools/dev/server"/utf8>>,
                        function => <<"start"/utf8>>,
                        line => 62,
                        value => _assert_fail,
                        start => 1379,
                        'end' => 1447,
                        pattern_start => 1390,
                        pattern_end => 1398})
    end,
    Context = {context,
        Project,
        Entry,
        Tailwind_entry,
        Priv@1,
        Proxies,
        Timeout,
        Max_body_size},
    Handler = fun(Request) -> case gleam@http@request:path_segments(Request) of
            [<<".lustre"/utf8>>, <<"ws"/utf8>>] ->
                lustre_dev_tools@dev@live_reload:start(
                    Request,
                    Project,
                    Error,
                    Watcher
                );

            _ ->
                lustre_dev_tools@dev@proxy:handle_websocket(
                    Request,
                    erlang:element(6, Context),
                    fun() ->
                        (wisp@wisp_mist:handler(
                            fun(_capture) ->
                                handle_wisp_request(_capture, Context)
                            end,
                            <<""/utf8>>
                        ))(Request)
                    end
                )
        end end,
    _pipe = mist:new(Handler),
    _pipe@1 = mist:port(_pipe, Port),
    _pipe@2 = mist:bind(_pipe@1, Host),
    _pipe@3 = case Tls of
        {some, {Certfile, Keyfile}} ->
            fun(_capture@1) -> mist:with_tls(_capture@1, Certfile, Keyfile) end;

        none ->
            fun gleam@function:identity/1
    end(_pipe@2),
    _pipe@4 = mist:after_start(
        _pipe@3,
        fun(Port@1, Scheme, _) -> print_start_message(Host, Port@1, Scheme) end
    ),
    _pipe@5 = mist:start(_pipe@4),
    gleam@result:map_error(
        _pipe@5,
        fun(Field@0) -> {could_not_start_dev_server, Field@0} end
    ).
