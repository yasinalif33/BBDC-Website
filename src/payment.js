// Payment and order status logic. Visitor copy never names an environment:
// a gift or order is only ever described by the status BBDC has verified,
// so the same wording is correct whatever mode the payment provider is in.
export function normalizePaymentStatus(raw) {
  const value = String(raw || '').trim().toLowerCase()
  if (['paid', 'success', 'successful', 'completed', 'complete'].includes(value)) return 'paid'
  if (['failed', 'failure', 'declined', 'error'].includes(value)) return 'failed'
  if (['cancelled', 'canceled', 'cancel'].includes(value)) return 'cancelled'
  if (['refunded', 'refund'].includes(value)) return 'refunded'
  if (['pending', 'initiated', 'processing', 'unpaid', ''].includes(value)) return 'pending'
  return 'pending'
}

// The provider mode may be published as a public setting. It is read for
// internal logic only and is never shown to visitors.
export function paymentModeFromSettings(settings) {
  if (!settings || typeof settings !== 'object') return 'unknown'
  const keys = ['payments.mode', 'payment.mode', 'payments.paystation.mode', 'payments.paystation.environment', 'website.paymentMode', 'paymentMode']
  for (const key of keys) {
    const value = String(settings[key] || '').trim().toLowerCase()
    if (value === 'live' || value === 'production') return 'live'
    if (value) return 'non-live'
  }
  return 'unknown'
}

const COPY = {
  paid: {
    en: ['Payment confirmed', 'Thank you. BBDC has verified your payment and recorded your gift.'],
    bn: ['পেমেন্ট নিশ্চিত হয়েছে', 'ধন্যবাদ। বিবিডিসি আপনার পেমেন্ট যাচাই করে উপহারটি রেকর্ড করেছে।'],
  },
  pending: {
    en: ['Payment pending', 'BBDC has not verified this payment yet. If you have just paid, please wait a few minutes and check again. Do not pay again unless BBDC asks you to.'],
    bn: ['পেমেন্ট অপেক্ষমাণ', 'বিবিডিসি এখনও এই পেমেন্ট যাচাই করেনি। আপনি সদ্য পেমেন্ট করে থাকলে কয়েক মিনিট অপেক্ষা করে আবার দেখুন। বিবিডিসি না বললে আবার পেমেন্ট করবেন না।'],
  },
  failed: {
    en: ['Payment failed', 'This payment did not go through and no gift was recorded. You can try again, or contact BBDC if money was taken from your account.'],
    bn: ['পেমেন্ট ব্যর্থ হয়েছে', 'এই পেমেন্ট সম্পন্ন হয়নি এবং কোনো উপহার রেকর্ড হয়নি। আবার চেষ্টা করতে পারেন, অথবা আপনার অ্যাকাউন্ট থেকে অর্থ কাটা হলে বিবিডিসির সঙ্গে যোগাযোগ করুন।'],
  },
  cancelled: {
    en: ['Payment cancelled', 'This payment was cancelled and no gift was recorded. You can start again whenever you are ready.'],
    bn: ['পেমেন্ট বাতিল হয়েছে', 'এই পেমেন্ট বাতিল করা হয়েছে এবং কোনো উপহার রেকর্ড হয়নি। প্রস্তুত হলে আবার শুরু করতে পারেন।'],
  },
  refunded: {
    en: ['Payment refunded', 'BBDC has recorded this payment as refunded. Contact BBDC if you have a question about it.'],
    bn: ['পেমেন্ট ফেরত দেওয়া হয়েছে', 'বিবিডিসি এই পেমেন্ট ফেরত হিসেবে রেকর্ড করেছে। প্রশ্ন থাকলে বিবিডিসির সঙ্গে যোগাযোগ করুন।'],
  },
  checking: {
    en: ['Checking your payment', 'Please wait while BBDC checks the payment status.'],
    bn: ['আপনার পেমেন্ট যাচাই হচ্ছে', 'বিবিডিসি পেমেন্টের অবস্থা যাচাই করার সময় অপেক্ষা করুন।'],
  },
  unverified: {
    en: ['Payment not verified', 'BBDC could not verify this payment from the link you used. If you completed a payment, keep your invoice or transaction reference and contact BBDC. Do not pay again until BBDC confirms.'],
    bn: ['পেমেন্ট যাচাই করা যায়নি', 'আপনি যে লিঙ্ক ব্যবহার করেছেন, তা থেকে বিবিডিসি এই পেমেন্ট যাচাই করতে পারেনি। পেমেন্ট সম্পন্ন করে থাকলে ইনভয়েস বা লেনদেনের রেফারেন্স রেখে বিবিডিসির সঙ্গে যোগাযোগ করুন। বিবিডিসি নিশ্চিত না করা পর্যন্ত আবার পেমেন্ট করবেন না।'],
  },
}

export function paymentStatusCopy(lang, status) {
  const key = COPY[status] ? status : 'pending'
  const [title, body] = COPY[key][lang === 'bn' ? 'bn' : 'en']
  return { status: key, title, body }
}

export function orderStatusCopy(lang, order) {
  const en = lang !== 'bn'
  const status = String(order?.status || 'pending').toLowerCase()
  const paymentStatus = String(order?.paymentStatus || 'unpaid').toLowerCase()
  const paid = paymentStatus === 'paid'
  return {
    status,
    paymentStatus,
    label: paid
      ? (en ? 'Paid' : 'পরিশোধিত')
      : status === 'cancelled' || status === 'canceled'
        ? (en ? 'Cancelled' : 'বাতিল')
        : (en ? 'Pending confirmation, payment not taken yet' : 'নিশ্চয়তার অপেক্ষায়, এখনও পেমেন্ট নেওয়া হয়নি'),
  }
}
