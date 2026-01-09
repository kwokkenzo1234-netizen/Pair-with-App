"use client";

import AnimatedShaderBackground from "@/components/ui/animated-shader-background";

/**
 * Demo component showing how to use the AnimatedShaderBackground
 * 
 * Usage:
 * ```tsx
 * import AnimatedShaderBackground from "@/components/ui/animated-shader-background";
 * 
 * export default function Page() {
 *   return (
 *     <div className="relative min-h-screen">
 *       <AnimatedShaderBackground />
 *       <div className="relative z-10">
 *         {/* Your content here *\/}
 *       </div>
 *     </div>
 *   );
 * }
 * ```
 */
export const AnimatedShaderBackgroundDemo = () => {
  return (
    <div className="relative w-full h-screen bg-background">
      <AnimatedShaderBackground />
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-foreground">
          <h1 className="text-4xl font-bold mb-4">Animated Shader Background</h1>
          <p className="text-muted-foreground">
            This is a demo of the animated shader background component
          </p>
        </div>
      </div>
    </div>
  );
};



