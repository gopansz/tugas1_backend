import express from 'express';
import { dataBuku } from '../tugas1/buku.js'; 
import { dataUser } from '../tugas1/user.js';

const app = express();
app.use(express.json());

app.get('/user', function(req, res){
    try {
        res.status(200).json({msg: "Success", data: dataUser});
    } catch (error) {
        res.status(501).json({msg: "Error", error: error.message});
    }
});

app.get('/buku', function(req, res){
    try {
        res.status(200).json({msg: "Success", data: dataBuku});
    } catch (error) {
        res.status(501).json({msg: "Error", error: error.message});
    }
});

app.put('/user/:id', (req, res) => {
   try {
    const {id} = req.params;
    const {nama, tipe_buku, pinjamJudulBuku} = req.body;

    let userIndex = id - 1;
    if(!(dataUser[userIndex])){
            return res.status(404).json({msg: "User tidak ditemukan"});
    }
    if(tipe_buku){
        let bukuIndex = dataBuku.findIndex(b =>
            b.buku.toLowerCase() === tipe_buku.toLowerCase()
        );

        if(bukuIndex === -1){
            return res.status(404).json({msg: "Buku tidak ditemukan"});
        }
        dataBuku[bukuIndex].dipinjam = nama;
        console.log(dataBuku[bukuIndex].dipinjam = nama);
        
        // if(pinjamJudulBuku){
        //     dataBuku[bukuIndex].judul = pinjamJudulBuku;
        // }
    }

        dataUser[userIndex] = {
            ...dataUser[userIndex],
            nama: nama ?? dataUser[userIndex].nama,
            tipe_buku: tipe_buku ?? dataUser[userIndex].tipe_buku,
            pinjamJudulBuku: pinjamJudulBuku ?? dataUser[userIndex].pinjamJudulBuku
        }
        return res.status(200).json({msg: "berhasil update", data: dataUser[userIndex]});
   } catch (error) {
        return res.status(501).json({msg: "Internal error", error: error.message});
   }  
})

app.delete('/user/:id', (req, res)  => {
    try {
        const {id} =req.params; 
        let userIndex = id - 1;
        if(!(dataUser[userIndex])){
            return res.status(404).json({msg: "User tidak ditemukan"});
        }
        
        dataBuku.forEach(buku => {
            if(buku.dipinjam === dataUser[userIndex].nama){
                buku.dipinjam = [];
            }
        });

        dataUser.splice(userIndex, 1);
        return  res.status(200).json({msg: "User deleted", data: dataUser});
    } catch (error) {
        return res.status(501).json({msg: "Error", error: error.message});
    }
});

app.post('/user', (req, res) => {
    try {
        const {nama, tipe_buku, pinjamJudulBuku} = req.body;

        dataUser.push({
            id: dataUser.length + 1,
            nama: nama,
            tipe_buku: tipe_buku,
            pinjamJudulBuku: pinjamJudulBuku
        });
        res.status(201).json({msg: "User added", data: dataUser});
    } catch (error) {
        res.status(501).json({msg: "Error", error: error.message});
    }
});

app.post('/buku', (req, res) => {
    try {
        const {buku, judul} = req.body;
        dataBuku.push({
            id: dataBuku.length + 1,
            buku: buku,
            judul: judul,
            dipinjam: []
        });
        res.status(201).json({msg: "Buku added", data: dataBuku});
    }
    catch (error) {
        res.status(501).json({msg: "Error", error: error.message});
    }
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
})