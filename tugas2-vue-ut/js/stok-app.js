new Vue({
    el: '#stokApp',
    data: {
        upbjjList: [],
        stok: [],
        filterUpbjj: '',
        filterKategori: '',
        filterStatus: '',
        sortBy: 'judul',

        // Form Tambah/Edit
        formBahan: {
            kode: '',
            judul: '',
            kategori: '',
            upbjj: '',
            lokasiRak: '',
            harga: 0,
            qty: 0,
            safety: 0,
            catatanHTML: ''
        },
        editMode: false,
        editIndex: -1
    },
    created() {
        if (typeof app !== 'undefined' && app.$data) {
            this.upbjjList = [...app.$data.upbjjList];
            this.stok = JSON.parse(JSON.stringify(app.$data.stok));
        }
    },
    computed: {
        availableKategori() {
            if (!this.filterUpbjj) return [];
            return [...new Set(this.stok
                .filter(s => s.upbjj === this.filterUpbjj)
                .map(s => s.kategori))];
        },
        filteredAndSortedStok() {
            let result = [...this.stok];

            if (this.filterUpbjj) result = result.filter(item => item.upbjj === this.filterUpbjj);
            if (this.filterKategori) result = result.filter(item => item.kategori === this.filterKategori);

            if (this.filterStatus === 'Menipis') {
                result = result.filter(item => item.qty < item.safety && item.qty > 0);
            } else if (this.filterStatus === 'Kosong') {
                result = result.filter(item => item.qty === 0);
            } else if (this.filterStatus === 'Aman') {
                result = result.filter(item => item.qty >= item.safety);
            }

            if (this.sortBy === 'judul') {
                result.sort((a, b) => a.judul.localeCompare(b.judul));
            } else if (this.sortBy === 'qty') {
                result.sort((a, b) => b.qty - a.qty);
            } else if (this.sortBy === 'harga') {
                result.sort((a, b) => b.harga - a.harga);
            }

            return result;
        }
    },
    watch: {
        filterUpbjj(newVal) {
            this.filterKategori = '';
            console.log('Watcher: Filter UT-Daerah berubah menjadi', newVal);
        },
        filterKategori() {
            console.log('Watcher: Filter Kategori berubah');
        },
        filterStatus() {
            console.log('Watcher: Filter Status berubah');
        },
        editMode(newVal) {
            console.log('Watcher: Mode Edit diubah menjadi', newVal ? 'Edit' : 'Tambah');
        }
    },
    methods: {
        getStatusText(item) {
            if (item.qty === 0) return "Kosong";
            if (item.qty < item.safety) return "Menipis";
            return "Aman";
        },
        getStatusClass(item) {
            if (item.qty === 0) return 'status-kosong';
            if (item.qty < item.safety) return 'status-menipis';
            return 'status-aman';
        },

        editBahanAjar(item) {
            this.editIndex = this.stok.findIndex(s => s.kode === item.kode);
            this.formBahan = JSON.parse(JSON.stringify(item));
            this.editMode = true;
        },

        simpanBahanAjar() {
            if (!this.formBahan.kode || !this.formBahan.judul || !this.formBahan.upbjj) {
                alert("❌ Kode, Judul, dan UT-Daerah wajib diisi!");
                return;
            }

            if (this.editMode && this.editIndex !== -1) {
                this.$set(this.stok, this.editIndex, { ...this.formBahan });
                alert("✅ Data berhasil diperbarui!");
            } else {
                this.stok.push({ ...this.formBahan });
                alert("✅ Bahan ajar baru berhasil ditambahkan!");
            }

            this.resetFormBahan();
        },

        batalEdit() {
            this.resetFormBahan();
        },

        resetFormBahan() {
            this.formBahan = {
                kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '',
                harga: 0, qty: 0, safety: 0, catatanHTML: ''
            };
            this.editMode = false;
            this.editIndex = -1;
        },

        resetFilter() {
            this.filterUpbjj = '';
            this.filterKategori = '';
            this.filterStatus = '';
            this.sortBy = 'judul';
        }
    }
});