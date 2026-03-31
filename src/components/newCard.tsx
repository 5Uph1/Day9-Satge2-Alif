import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Link } from "react-router-dom"

type CardProps = React.ComponentProps<typeof Card> & {
  id: string
  title: string
  LitleDescription: string
  description: string
  footer: boolean
}

export function CardSmall({ id, title, LitleDescription, description, footer, className, ...props }: CardProps) {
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
        </div>
      </CardHeader>
      <CardContent>
        <p>
          {description}
        </p>
      </CardContent>
      {footer && (
        <CardFooter>
            <Button variant="outline" size="sm" className="w-full">
                <Link to={`/cart/${id}`} className="w-full">
                    View
                </Link>
            </Button>
        </CardFooter>
      )}
    </Card>
  )
}
