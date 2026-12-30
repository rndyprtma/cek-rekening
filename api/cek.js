export default async function handler(req, res) {
    // Hanya izinkan metode POST
    if (req.method !== 'POST') {
        return res.status(405).json({ success: false, message: 'Method not allowed' });
    }

    const { provider, accountNumber } = req.body;

    if (!provider || !accountNumber) {
        return res.status(400).json({ success: false, message: 'Data tidak lengkap' });
    }

    // =========================================================================
    // MODE SIMULASI (DUMMY DATA)
    // Hapus bagian ini jika sudah menghubungkan API asli (Xendit/Flip/Midtrans)
    // =========================================================================
    
    // Simulasi jeda jaringan 1 detik
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Daftar nomor uji coba yang dianggap terdaftar
    const dummyDatabase = {
        'DANA-081234567890': 'BUDI SANTOSO',
        'OVO-081234567890': 'BUDI SANTOSO',
        'GOPAY-081234567890': 'BUDI SANTOSO',
        'BCA-1234567890': 'SITI AMINAH',
        'BRI-001122334455': 'ANDI WIJAYA',
        'MANDIRI-9876543210': 'PT MAJU SEJAHTERA'
    };

    const lookupKey = `${provider}-${accountNumber}`;
    const foundName = dummyDatabase[lookupKey];

    if (foundName) {
        return res.status(200).json({
            success: true,
            accountName: foundName,
            provider,
            accountNumber
        });
    } else {
        return res.status(200).json({
            success: false,
            message: 'Nomor tidak ditemukan dalam database simulasi.'
        });
    }

    // =========================================================================
    // CONTOH INTEGRASI API ASLI (MISAL: XENDIT BANK ACCOUNT DATA)
    // Nantinya kode di bawah ini yang akan menggantikan mode simulasi di atas
    // =========================================================================
    /*
    try {
        const apiKey = process.env.PAYMENT_GATEWAY_API_KEY; // Disimpan di pengaturan Vercel
        const response = await fetch('https://xendit.co', {
            method: 'POST',
            headers: {
                'Authorization': 'Basic ' + Buffer.from(apiKey + ':').toString('base64'),
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                bank_account_number: accountNumber,
                bank_code: provider
            })
        });
        const data = await response.json();
        // Olah hasil respon dari API resmi dan kirim ke frontend
    } catch (err) {
        return res.status(500).json({ success: false, message: 'Gagal menghubungi penyedia API' });
    }
    */
}

