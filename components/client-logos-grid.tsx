import Image from "next/image"

interface ClientLogo {
  name: string
  industry?: string
  logo?: string
}

interface ClientLogosGridProps {
  clients: ClientLogo[]
}

export function ClientLogosGrid({ clients }: ClientLogosGridProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
      {clients.map((client, index) => (
        <div
          key={index}
          className="relative aspect-3/2 bg-white border-2 border-neutral-100 flex flex-col items-center justify-center p-0 overflow-hidden"
        >
          {client.logo ? (
            <div className="absolute inset-0 z-10 p-4">
              <Image
                src={client.logo}
                alt={client.name}
                fill
                className="object-contain"
              />
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center z-10 p-6">
              <h3 className="text-base md:text-lg font-semibold text-neutral-900 text-center">
                {client.name}
              </h3>
            </div>
          )}

          {!client.logo && (
            <div className="relative z-10 text-center mt-auto w-full pb-6 px-4">
              {client.industry && (
                <p className="text-[10px] text-neutral-400 uppercase tracking-widest">
                  {client.industry}
                </p>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
