"use client";

import { useState } from "react";
import { Download, Eye, FileText, X, Info } from "lucide-react";
import { DEMO_PORTAL_SNAPSHOT } from "@/lib/services/demo-service";
import type { InvoiceRecord } from "@/lib/services/types";
import { formatMur } from "@/lib/plans";
import Card from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

function downloadSummary(invoice: InvoiceRecord) {
  const lines = [
    "SAIRFLEX TELECOM — SAMPLE INVOICE SUMMARY (DEMO DATA)",
    "=====================================================",
    `Reference: ${invoice.reference}`,
    `Period:    ${invoice.period}`,
    `Issued:    ${invoice.issuedDate}`,
    `Due Date:  ${invoice.dueDate}`,
    `Status:    ${invoice.status}`,
    "",
    "Line Items:",
    ...invoice.lineItems.map(
      (item) => `  - ${item.label} (${item.description}): ${formatMur(item.amountMur)}`
    ),
    "",
    `Total (Illustrative): ${formatMur(invoice.amountMur)}`,
    "",
    "NOTE: This is a demonstration statement generated client-side.",
    "No real charges or payments are associated with this record.",
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${invoice.reference.toLowerCase()}.txt`;
  link.click();
  URL.revokeObjectURL(url);
}

export default function BillingManager() {
  const { invoices } = DEMO_PORTAL_SNAPSHOT;
  const dueInvoice = invoices.find((inv) => inv.status === "Due") ?? invoices[0];
  const [selectedInvoice, setSelectedInvoice] = useState<InvoiceRecord | null>(null);
  const [payNotice, setPayNotice] = useState<string | null>(null);

  return (
    <div className="space-y-6">
      {/* Current Statement Summary */}
      <Card className="p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-mist">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark mb-1">
              Latest Sample Statement · {dueInvoice.reference}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy tabular-nums">
              {formatMur(dueInvoice.amountMur)}
            </h2>
            <p className="text-sm text-slate-text mt-1">
              {dueInvoice.period} · Illustrative due date: {dueInvoice.dueDate}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() => setSelectedInvoice(dueInvoice)}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Inspect Breakdown
            </Button>
            <Button
              variant="primary"
              onClick={() =>
                setPayNotice(
                  "No payment gateway is connected. Integrate POST /api/portal/payments/intent to accept real invoice settlements."
                )
              }
            >
              Pay Statement (Preview)
            </Button>
          </div>
        </div>

        {payNotice && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-amber-200 bg-warning-soft px-4 py-3 text-sm text-amber-950 flex items-start gap-2.5"
          >
            <Info className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
            <p>{payNotice}</p>
          </div>
        )}

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-sm min-w-[460px]">
            <thead>
              <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                <th className="pb-2.5 font-semibold">Line Item</th>
                <th className="pb-2.5 font-semibold">Description</th>
                <th className="pb-2.5 font-semibold text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-mist/70">
              {dueInvoice.lineItems.map((item) => (
                <tr key={item.label}>
                  <td className="py-3 font-medium text-navy">{item.label}</td>
                  <td className="py-3 text-slate-text">{item.description}</td>
                  <td className="py-3 text-right font-semibold text-navy tabular-nums">
                    {formatMur(item.amountMur)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Invoice History */}
      <Card className="p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-5">
          <FileText className="h-5 w-5 text-teal-dark" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-navy">Invoice History (Sample)</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-mist text-left text-xs uppercase tracking-[0.08em] text-text-muted">
                <th className="pb-3 font-semibold">Reference</th>
                <th className="pb-3 font-semibold">Period</th>
                <th className="pb-3 font-semibold">Issued</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold text-right">Amount</th>
                <th className="pb-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-mist/70">
              {invoices.map((inv) => (
                <tr key={inv.id}>
                  <td className="py-3.5 font-semibold text-navy tabular-nums">{inv.reference}</td>
                  <td className="py-3.5 text-slate-text">{inv.period}</td>
                  <td className="py-3.5 text-slate-text whitespace-nowrap">{inv.issuedDate}</td>
                  <td className="py-3.5">
                    <span
                      className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        inv.status === "Paid"
                          ? "bg-success-soft text-success"
                          : "bg-warning-soft text-amber-900"
                      }`}
                    >
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-right font-semibold text-navy tabular-nums">
                    {formatMur(inv.amountMur)}
                  </td>
                  <td className="py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedInvoice(inv)}
                        className="text-xs font-semibold text-teal-dark hover:underline cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => downloadSummary(inv)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-text hover:text-navy cursor-pointer"
                        aria-label={`Download sample summary for ${inv.reference}`}
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        TXT
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Invoice Modal */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-deep/65 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="invoice-modal-title"
        >
          <Card className="w-full max-w-lg p-6 sm:p-7 shadow-2xl">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-mist">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark">
                  Sample Invoice Preview
                </p>
                <h3 id="invoice-modal-title" className="text-xl font-bold text-navy mt-1 tabular-nums">
                  {selectedInvoice.reference}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                aria-label="Close invoice preview"
                className="p-2 rounded-lg text-slate-text hover:bg-surface-muted hover:text-navy cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="py-4 space-y-2 text-sm">
              <p className="text-slate-text">
                <strong className="text-navy">Period:</strong> {selectedInvoice.period}
              </p>
              <p className="text-slate-text">
                <strong className="text-navy">Payment Channel:</strong> {selectedInvoice.method}
              </p>
            </div>

            <ul className="divide-y divide-slate-mist border-y border-slate-mist py-2 text-sm">
              {selectedInvoice.lineItems.map((item) => (
                <li key={item.label} className="py-2.5 flex justify-between gap-3">
                  <div>
                    <p className="font-medium text-navy">{item.label}</p>
                    <p className="text-xs text-text-muted">{item.description}</p>
                  </div>
                  <span className="font-semibold text-navy tabular-nums shrink-0">
                    {formatMur(item.amountMur)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="pt-4 flex items-center justify-between">
              <span className="font-semibold text-navy">Sample Total</span>
              <span className="text-xl font-bold text-navy tabular-nums">
                {formatMur(selectedInvoice.amountMur)}
              </span>
            </div>

            <div className="mt-6 flex justify-end gap-2.5">
              <Button variant="outline" size="sm" onClick={() => downloadSummary(selectedInvoice)}>
                <Download className="h-4 w-4" aria-hidden="true" />
                Download TXT Summary
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setSelectedInvoice(null)}>
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
