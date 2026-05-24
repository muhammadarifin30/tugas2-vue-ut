new Vue({
    el: '#trackingApp',
    data: {
        pengirimanList: [],
        paket: [],
        tracking: {},
        newDO: {
            nim: '',
            nama: '',
            ekspedisi: '',
            paket: '',
            tanggalKirim: new Date().toISOString().split('T')[0]
        },
        cariNomorDO: '',
        selectedTracking: null,
        selectedPaket: null
    },
    created() {
        if (typeof app !== 'undefined' && app.$data) {
            this.pengirimanList = app.$data.pengirimanList || [];
            this.paket = app.$data.paket || [];
            this.tracking = JSON.parse(JSON.stringify(app.$data.tracking || {}));
        }
    },
    computed: {
        // Computed untuk validasi form (menunjukkan computed property)
        isFormValid() {
            return this.newDO.nim && 
                   this.newDO.nama && 
                   this.newDO.ekspedisi && 
                   this.newDO.paket;
        }
    },
    watch: {
        // Watcher 1
        'newDO.paket'(newVal) {
            console.log('Watcher: Paket diubah menjadi', newVal);
            this.updatePaketDetail();
        },
        // Watcher 2
        cariNomorDO(newVal) {
            console.log('Watcher: Nomor DO pencarian diubah menjadi', newVal);
            if (newVal === '') {
                this.selectedTracking = null;
            }
        }
    },
    methods: {
        updatePaketDetail() {
            this.selectedPaket = this.paket.find(p => p.kode === this.newDO.paket);
        },

        tambahDO() {
            if (!this.isFormValid) {
                alert("❌ Mohon lengkapi NIM, Nama, Ekspedisi, dan Paket!");
                return;
            }

            const tahun = new Date().getFullYear();
            const sequence = Object.keys(this.tracking).length + 1;
            const nomorDO = `DO${tahun}-${String(sequence).padStart(4, '0')}`;

            this.tracking[nomorDO] = {
                nomorDO: nomorDO,
                nim: this.newDO.nim,
                nama: this.newDO.nama,
                status: "Dalam Perjalanan",
                ekspedisi: this.newDO.ekspedisi,
                tanggalKirim: this.newDO.tanggalKirim,
                paket: this.newDO.paket,
                total: this.selectedPaket ? this.selectedPaket.harga : 0,
                perjalanan: [
                    {
                        waktu: new Date().toLocaleString('id-ID'),
                        keterangan: "Delivery Order berhasil dibuat"
                    }
                ]
            };

            alert(`✅ Delivery Order berhasil dibuat!\nNomor DO: ${nomorDO}`);
            this.resetForm();
        },

        resetForm() {
            this.newDO = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: '',
                tanggalKirim: new Date().toISOString().split('T')[0]
            };
            this.selectedPaket = null;
        },

        cariTracking() {
            if (!this.cariNomorDO.trim()) {
                alert("Masukkan Nomor Delivery Order!");
                return;
            }

            const key = this.cariNomorDO.trim();
            this.selectedTracking = this.tracking[key] || null;

            if (!this.selectedTracking) {
                alert("Nomor DO tidak ditemukan!");
            }
        },

        getStatusClass(tracking) {
            if (tracking.status === "Dalam Perjalanan") return 'status-menipis';
            if (tracking.status === "Selesai") return 'status-aman';
            return 'status-kosong';
        }
    }
});