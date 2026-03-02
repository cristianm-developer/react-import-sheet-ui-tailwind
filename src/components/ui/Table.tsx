import * as React from "react";

const TableRoot = React.forwardRef<
  HTMLTableElement,
  React.TableHTMLAttributes<HTMLTableElement> & { className?: string }
>(({ className = "", ...props }, ref) => (
  <table ref={ref} className={`ris-table min-w-full divide-y divide-gray-200 ${className}`.trim()} {...props} />
));

TableRoot.displayName = "Table";

const TableHead = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className = "", ...props }, ref) => (
  <thead ref={ref} className={`ris-table-head bg-gray-50 ${className}`.trim()} {...props} />
));
TableHead.displayName = "Table.Head";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement> & { className?: string }
>(({ className = "", ...props }, ref) => (
  <tbody ref={ref} className={`ris-table-body divide-y divide-gray-200 bg-white ${className}`.trim()} {...props} />
));
TableBody.displayName = "Table.Body";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement> & { className?: string }
>(({ className = "", ...props }, ref) => (
  <tr ref={ref} className={`ris-table-row ${className}`.trim()} {...props} />
));
TableRow.displayName = "Table.Row";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement> & { className?: string }
>(({ className = "", ...props }, ref) => (
  <td ref={ref} className={`ris-table-cell px-4 py-2 text-sm text-gray-900 ${className}`.trim()} {...props} />
));
TableCell.displayName = "Table.Cell";

export const Table = Object.assign(TableRoot, {
  Head: TableHead,
  Body: TableBody,
  Row: TableRow,
  Cell: TableCell,
});
