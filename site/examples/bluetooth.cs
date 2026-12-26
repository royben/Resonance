using Resonance;
using Resonance.Adapters.Bluetooth;

public static class BluetoothPeer
{
    public static IResonanceTransporter Create(string deviceAddress) =>
        ResonanceTransporter.Builder.Create()
            .WithBluetoothAdapter()
            .WithAddress(deviceAddress)
            .WithJsonTranscoding()
            .Build();
}
