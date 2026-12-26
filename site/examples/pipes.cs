using System.IO.Pipes;
using Resonance;
using Resonance.Adapters.NamedPipes;

if (!OperatingSystem.IsWindows()) throw new PlatformNotSupportedException();
string name = $"resonance-{Guid.NewGuid():N}";
using var pipe = new NamedPipeServerStream(name, PipeDirection.InOut, 1,
    PipeTransmissionMode.Byte, PipeOptions.Asynchronous | PipeOptions.CurrentUserOnly);
using var client = new ResonanceTransporter(new NamedPipesAdapter(name));
var waiting = pipe.WaitForConnectionAsync();
var connecting = client.ConnectAsync();
await waiting.WaitAsync(TimeSpan.FromSeconds(5));

using var server = new ResonanceTransporter(new NamedPipesAdapter(pipe));
server.RegisterRequestHandler<Status, State>(_ => new State("ready"));
await Task.WhenAll(connecting, server.ConnectAsync());
var result = await client.SendRequestAsync<Status, State>(new Status());
Console.WriteLine(result.Text); // ready

public record Status();
public record State(string Text);
