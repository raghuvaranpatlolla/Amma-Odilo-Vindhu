import jsPDF from "jspdf";

export function generatePDF(cartItems, total) {
  if (!cartItems.length) {
    return;
  }

  const pdf = new jsPDF();
  let y = 20;

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text("Amma Odilo Vindhu Restaurant", 14, y);
  y += 8;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(11);
  pdf.text("Order Summary", 14, y);
  y += 12;

  cartItems.forEach((item, index) => {
    pdf.setFont("helvetica", "bold");
    pdf.text(`${index + 1}. ${item.name}`, 14, y);
    y += 6;
    pdf.setFont("helvetica", "normal");
    pdf.text(
      `Qty: ${item.quantity}    Unit: Rs.${item.price}    Line Total: Rs.${
        item.quantity * item.price
      }`,
      14,
      y
    );
    y += 10;
  });

  pdf.setFont("helvetica", "bold");
  pdf.text(`Grand Total: Rs.${total}`, 14, y + 4);
  pdf.save("amma-odilo-order.pdf");
}
