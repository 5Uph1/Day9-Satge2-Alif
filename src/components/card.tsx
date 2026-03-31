import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

type CardProps = React.ComponentProps<typeof Card> & {
  title: string
  LitleDescription: string
  description: string
  eventOnClick: () => void
  counter: number
}

export function CardSmall({ title, LitleDescription, description, eventOnClick, counter, className, ...props }: CardProps) {
  return (
    <Card size="sm" className="min-w-xs">
      <CardHeader>
        <div className="flex">
            <div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>
                    {LitleDescription}
                </CardDescription>
            </div>
            <div className="ms-auto">
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-600">
                    +{counter}
                </span>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <p>
          {description}
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" size="sm" className="w-full" onClick={eventOnClick}>
          Beli
        </Button>
      </CardFooter>
    </Card>
  )
}
