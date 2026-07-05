import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export function ControlPanel() {
  return (
    <Card className="absolute top-4 left-4 p-6 bg-card/90 backdrop-blur-sm border-border">
      <div className="space-y-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Return Channel Casing</h1>
          <p className="text-sm text-muted-foreground mt-1">3D Viewer</p>
        </div>
        
        <Separator className="bg-border" />
        
        <div className="space-y-3 text-sm">
          <div>
            <h3 className="font-semibold text-foreground mb-2">Controls</h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Left click + drag to rotate</li>
              <li>• Right click + drag to pan</li>
              <li>• Scroll to zoom in/out</li>
            </ul>
          </div>
          
          <Separator className="bg-border/50" />
          
          <div>
            <h3 className="font-semibold text-foreground mb-2">Specifications</h3>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Material: Stainless Steel 316</li>
              <li>• Tie Rods: 8 high-strength rods</li>
              <li>• Flanges: ANSI B16.5 Class 600</li>
              <li>• Max Pressure: 100 bar</li>
              <li>• Temperature: Up to 150°C</li>
            </ul>
          </div>
        </div>
      </div>
    </Card>
  );
}
