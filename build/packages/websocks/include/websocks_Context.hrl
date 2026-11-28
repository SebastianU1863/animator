-record(context, {
    role :: websocks:role(),
    limits :: websocks:limits(),
    compression :: websocks:compression(),
    buffer :: bitstring(),
    fragmentation :: websocks:fragmentation()
}).
