import { Component, signal, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss'],
})
export class ConfirmModalComponent {
  // ✅ Reactive visibility with signals
  isVisible = signal(false);

  // ✅ Customizable modal content
  @Input() title = 'Confirm Action';
  @Input() message = 'Are you sure you want to continue?';
  @Input() confirmText = 'Yes';
  @Input() cancelText = 'Cancel';

  // ✅ Outputs to parent
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  open() {
    this.isVisible.set(true);
  }

  close() {
    this.isVisible.set(false);
  }

  onConfirm() {
    this.confirm.emit();
    this.close();
  }

  onCancel() {
    this.cancel.emit();
    this.close();
  }
}
