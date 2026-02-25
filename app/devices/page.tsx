import DeviceCard from "@/components/DeviceCard";

const mockDevices = [
  { id: 1, name: "Device 1", status: "active" },
  { id: 2, name: "Device 2", status: "active" },
  { id: 3, name: "Device 3", status: "inactive" },
];

export default function Devices() {
  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">Devices</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {mockDevices.map((device: { id: any; }) => (
          <DeviceCard key={device.id} {...device} />
        ))}
      </div>
    </div>
  );
}