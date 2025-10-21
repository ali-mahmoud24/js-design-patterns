// Base Document Object
const Document = {
  header: '',
  footer: '',
  pages: 0,
  text: '',

  setHeader(header) {
    this.header = header;
  },

  setFooter(footer) {
    this.footer = footer;
  },

  setPages(pages) {
    this.pages = pages;
  },

  setText(text) {
    this.text = text;
  },

  getInfo() {
    return `Header: ${this.header}, Footer: ${this.footer}, Pages: ${this.pages}, Text: ${this.text}`;
  },

  clone() {
    // Create a new document using this document as prototype
    return Object.create(this);
  }
};

// Create a new document
const doc1 = Object.create(Document);
doc1.setHeader("Document 1 Header");
doc1.setFooter("Document 1 Footer");
doc1.setPages(10);
doc1.setText("This is the text of document 1.");

console.log("Original Document:");
console.log(doc1.getInfo());

// Clone the document
const doc2 = doc1.clone();
doc2.setHeader("Document 2 Header");
doc2.setText("This is the text of document 2.");

console.log("\nCloned Document:");
console.log(doc2.getInfo());

// Original no change
console.log("\nOriginal Document after cloning:");
console.log(doc1.getInfo());
