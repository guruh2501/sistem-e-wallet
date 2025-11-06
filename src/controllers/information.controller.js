// Simple static information controller
exports.getBanners = async (req, res) => {
  try {
    const banners = [
      { id: 1, title: 'Promo Pulsa 10%', image: 'https://example.com/banner1.jpg' },
      { id: 2, title: 'Cashback Topup', image: 'https://example.com/banner2.jpg' }
    ];
    res.json({ status: 'success', data: { banners } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Gagal mengambil banner' });
  }
};

exports.getServices = async (req, res) => {
  try {
    const services = [
      { id: 'pulsa', name: 'Bayar Pulsa' },
      { id: 'game', name: 'Voucher Game' },
      { id: 'pln', name: 'Bayar Listrik' }
    ];
    res.json({ status: 'success', data: { services } });
  } catch (error) {
    res.status(500).json({ status: 'error', message: 'Gagal mengambil services' });
  }
};