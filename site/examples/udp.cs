using System.Net;
using Resonance;
using Resonance.Adapters.Udp;

var a = new IPEndPoint(IPAddress.Loopback, 15991);
var b = new IPEndPoint(IPAddress.Loopback, 15992);
using var sender = new ResonanceTransporter(new UdpAdapter(a, b));
using var receiver = new ResonanceTransporter(new UdpAdapter(b, a));
var received = new TaskCompletionSource<int>(
    TaskCreationOptions.RunContinuationsAsynchronously);
receiver.RegisterMessageHandler<Reading>(r => { received.TrySetResult(r.Object.Value); });
await receiver.ConnectAsync();
await sender.ConnectAsync();
await sender.SendAsync(new Reading(23));
Console.WriteLine(await received.Task.WaitAsync(TimeSpan.FromSeconds(5))); // 23

public record Reading(int Value);
