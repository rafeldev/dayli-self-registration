import { formatDateTime, getExcerpt } from '../../lib/date'
import type { StressRecord } from '../../types/stress-record'
import {
  AlertDialog,
  AlertDialogActionButton,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogCancelButton,
} from '../ui/alert-dialog'

type DeleteRecordDialogProps = {
  record: StressRecord | null
  onClose: () => void
  onConfirm: (recordId: string) => void | Promise<void>
}

export const DeleteRecordDialog = ({ record, onClose, onConfirm }: DeleteRecordDialogProps) => {
  return (
    <AlertDialog open={Boolean(record)} onOpenChange={(isOpen) => (!isOpen ? onClose() : undefined)}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="text-lg font-semibold text-[var(--foreground)]">
            Eliminar registro
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-7 text-[var(--muted-foreground)]">
            {record
              ? `Se eliminará el registro del ${formatDateTime(record.occurredAt)}. ${getExcerpt(record.stressfulEvent, 95)}`
              : ''}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancelButton>Cancelar</AlertDialogCancelButton>
          <AlertDialogActionButton onClick={() => (record ? onConfirm(record.id) : undefined)}>
            Eliminar
          </AlertDialogActionButton>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
