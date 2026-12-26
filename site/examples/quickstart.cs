using Resonance;
using Resonance.Adapters.InMemory;

using var client = new ResonanceTransporter(new InMemoryAdapter("demo"));
using var server = new ResonanceTransporter(new InMemoryAdapter("demo"));

server.RegisterRequestHandler<Add, Sum>(q => new Sum(q.A + q.B));

await server.ConnectAsync();
await client.ConnectAsync();

var reply = await client.SendRequestAsync<Add, Sum>(new Add(19, 23));
Console.WriteLine(reply.Value); // 42

public record Add(int A, int B);
public record Sum(int Value);
