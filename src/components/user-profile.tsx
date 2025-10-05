import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gem, ShieldCheck, Sparkles, Trophy } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function UserProfile() {
  const avatarImage = PlaceHolderImages.find(img => img.id === 'avatar-1');

  const badges = [
    { icon: <Trophy className="size-4" />, label: "Story Scholar" },
    { icon: <ShieldCheck className="size-4" />, label: "Main Idea Master" },
    { icon: <Sparkles className="size-4" />, label: "Vocabulary Whiz" },
  ]

  return (
    <Card className="border-0 bg-transparent shadow-none">
      <CardContent className="p-2 flex flex-col items-center text-center gap-4">
        <Avatar className="h-24 w-24 border-2 border-primary">
          <AvatarImage src={avatarImage?.imageUrl} alt="Explorer Avatar" data-ai-hint={avatarImage?.imageHint} />
          <AvatarFallback>AV</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-semibold text-lg">Explorer Alex</h3>
          <div className="flex justify-center gap-4 mt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Gem className="size-4 text-primary" />
              <span>1,250</span>
            </div>
            <div className="flex items-center gap-1">
              <Sparkles className="size-4 text-yellow-400" />
              <span>3,400</span>
            </div>
          </div>
        </div>
        <div className="w-full">
            <h4 className="font-semibold text-left mb-2 text-sm">Badges</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
                {badges.map((badge, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center justify-center gap-1.5 p-2 rounded-md">
                        {badge.icon}
                        <span>{badge.label}</span>
                    </Badge>
                ))}
            </div>
        </div>
      </CardContent>
    </Card>
  )
}
