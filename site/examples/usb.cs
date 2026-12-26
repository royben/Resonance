using Resonance;
using Resonance.Adapters.Usb;

public static class SerialPeer
{
    public static IResonanceTransporter Create(string port) =>
        ResonanceTransporter.Builder.Create()
            .WithUsbAdapter()
            .WithPort(port)
            .WithBaudRate(BaudRates.BR_115200)
            .WithJsonTranscoding()
            .Build();
}
