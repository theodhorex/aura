import type { ActionStatus, RecentAction } from "@/types"
import { EmptyState } from "@/components/ui/empty-state"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface RecentActionsTableProps {
  actions: RecentAction[]
}

const statusVariant: Record<ActionStatus, "default" | "secondary" | "outline"> = {
  Completed: "default",
  Pending: "secondary",
  Queued: "outline",
}

export function RecentActionsTable({ actions }: RecentActionsTableProps) {
  if (!actions.length) {
    return (
      <EmptyState
        title="No recent actions"
        description="Your protocol actions and rebalance events will appear here."
      />
    )
  }

  return (
    <Card className="rounded-2xl border-border/60 bg-card/95 shadow-sm">
      <CardHeader>
        <CardTitle>Recent Actions</CardTitle>
        <CardDescription>Latest automated and user-triggered routing events.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Action</TableHead>
              <TableHead>Protocol</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Time</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {actions.map((action) => (
              <TableRow key={action.id}>
                <TableCell className="font-medium">{action.action}</TableCell>
                <TableCell>{action.protocol}</TableCell>
                <TableCell>{action.amount}</TableCell>
                <TableCell>
                  <Badge variant={statusVariant[action.status]}>{action.status}</Badge>
                </TableCell>
                <TableCell className="text-right text-muted-foreground">{action.time}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
