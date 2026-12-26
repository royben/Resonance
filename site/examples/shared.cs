using Resonance;
using Resonance.Adapters.SharedMemory;

if (!OperatingSystem.IsWindows()) throw new PlatformNotSupportedException();
var channel = $"demo-{Guid.NewGuid():N}";
using var reader = new ResonanceTransporter(new SharedMemoryAdapter(channel));
using var writer = new ResonanceTransporter(new SharedMemoryAdapter(channel));
reader.RegisterRequestHandler<Read, Sample>(_ => new Sample(27));
await reader.ConnectAsync();
await writer.ConnectAsync();
var sample = await writer.SendRequestAsync<Read, Sample>(new Read());
Console.WriteLine(sample.Value); // 27

public record Read();
public record Sample(int Value);
