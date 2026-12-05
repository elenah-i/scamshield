// Sample reports for the demo (see 6.1).
// The numbers are obviously fake, so no real person's number is labelled as a scam (see 7.5).
// In weeks 11 and 12 these move into Firestore.

const hoursAgo = (h) => Date.now() - h * 60 * 60 * 1000;

export const SAMPLE_REPORTS = [
  { id: "s1", type: "phone", value: "+923000000001", category: "prize", description: "Said I won a car in a lucky draw and must pay a processing fee to receive it.", userId: "sample-1", createdAt: hoursAgo(2), isSample: true },
  { id: "s2", type: "phone", value: "+923000000001", category: "prize", description: "Same lucky draw message, asked me to send money first.", userId: "sample-2", createdAt: hoursAgo(5), isSample: true },
  { id: "s3", type: "phone", value: "+923000000001", category: "prize", description: "Called my mother saying she won a cash prize.", userId: "sample-3", createdAt: hoursAgo(26), isSample: true },
  { id: "s4", type: "phone", value: "+923000000002", category: "bank", description: "Pretended to be from my bank and asked for the OTP sent to my phone.", userId: "sample-1", createdAt: hoursAgo(8), isSample: true },
  { id: "s5", type: "link", value: "free-prize-claim-example.com", category: "prize", description: "Link in an SMS asking to claim a free prize by entering card details.", userId: "sample-2", createdAt: hoursAgo(12), isSample: true },
  { id: "s6", type: "phone", value: "+923000000003", category: "job", description: "Offered an online job and asked for a registration fee.", userId: "sample-4", createdAt: hoursAgo(30), isSample: true },
  { id: "s7", type: "link", value: "cheap-phones-sale-example.shop", category: "shop", description: "Fake shop on social media. Took payment and never delivered.", userId: "sample-3", createdAt: hoursAgo(48), isSample: true },
  { id: "s8", type: "phone", value: "+923000000004", category: "investment", description: "Promised to double my money in one week.", userId: "sample-5", createdAt: hoursAgo(72), isSample: true },
];
