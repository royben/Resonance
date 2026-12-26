using Resonance;
using Resonance.Adapters.InMemory;
using Resonance.RPC;

using var client = new ResonanceTransporter(new InMemoryAdapter("rpc"));
using var server = new ResonanceTransporter(new InMemoryAdapter("rpc"));
await server.ConnectAsync();
await client.ConnectAsync();

server.RegisterService<ICalculator, Calculator>(new Calculator());
var calculator = client.CreateClientProxy<ICalculator>();
var result = calculator.Add(new Pair(19, 23));
Console.WriteLine(result.Value); // 42

public interface ICalculator { Total Add(Pair pair); }
public class Calculator : ICalculator
{
    public Total Add(Pair pair) => new Total(pair.Left + pair.Right);
}
public record Pair(int Left, int Right);
public record Total(int Value);
