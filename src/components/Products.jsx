const Products = () => {
  return (
    <>
      <div class="search-box">
        <input type="text" id="searchInput" placeholder="Cari produk..." />
      </div>

      <div class="grid-title">
        <h3 id="homecare">Homecare</h3>
      </div>

      <div class="product-grid">
        <div class="product-card">
          <img src="assets/img/soklin-pewangi.jpeg" alt="Product" />
          <p>So Klin Pewangi All Variant</p>
          <p class="price">Rp 9.500</p>
        </div>
        <div class="product-card">
          <img src="assets/img/soklin-lantai.jpeg" alt="Product" />
          <p>So Klin Lantai Sereh</p>
          <p class="price">Rp 10.000</p>
        </div>
        <div class="product-card">
          <img src="assets/img/daia-detergent-bubuk.jpeg" alt="Product" />
          <p>DAIA Detergent Bubuk</p>
          <p class="price">Rp 26.500 (1,5 Kg)</p>
        </div>
        <div class="product-card">
          <img src="assets/img/jaz1-detergent-bubuk.jpeg" alt="Product" />
          <p>Jaz1 Detergent Bubuk</p>
          <p class="price">Rp 27.500 (1,6 Kg)</p>
        </div>
        <div class="product-card">
          <img src="assets/img/jaz1-detergent-liquid.jpeg" alt="Product" />
          <p>
            <s>Jaz 1 Detergent Liquid</s>
          </p>
          <p class="price">
            <s> 12.500 (700 ml) | Rp 9.500 (510 ml) </s>
          </p>
        </div>
        <div class="product-card">
          <img src="assets/img/bukrim-superklin.jpeg" alt="Product" />
          <p>Bukrim: SuperKlin Detergent Liquid</p>
          <p class="price">Rp 46.000 (4,5 L)</p>
        </div>
        <div class="product-card">
          <img src="assets/img/boom-detergent-cair.jpeg" alt="Product" />
          <p>Boom Detergent Liquid</p>
          <p class="price">Rp 8.500 (510 ml)</p>
        </div>
        <div class="product-card">
          <img src="assets/img/sos-karbol.jpeg" alt="Product" />
          <p>SOS Karbol Cemara</p>
          <p class="price">Rp 10.000</p>
        </div>
        <div class="product-card">
          <img src="assets/img/mama-lime.jpeg" alt="Product" />
          <p>Mama Lemon/ Mama Lime</p>
          <p class="price">Rp 8.500 (680 ml)</p>
        </div>
        <div class="product-card">
          <img src="assets/img/sunlight-antibau.jpeg" alt="Product" />
          <p>Sunlight Anti Bau</p>
          <p class="price">Rp 9.500 (600 ml)</p>
        </div>
        <div class="product-card">
          <img src="#" alt="Product" />
          <p>Sunlight Jeruk Nipis</p>
          <p class="price">Rp 9.500 (600 ml)</p>
        </div>
      </div>
      <div class="grid-title">
        <h3 id="personal-care">Personal Care</h3>
      </div>

      <div class="product-grid">
        <div class="product-card">
          <img src="#" alt="Product" />
          <p>So Klin Pewangi All Variant</p>
          <p class="price">Rp 9.500</p>
        </div>
        <div class="product-card">
          <img src="#" alt="Product" />
          <p>So Klin Lantai Sereh</p>
          <p class="price">Rp 10.000</p>
        </div>
        <div class="product-card">
          <img src="#" alt="Product" />
          <p>DAIA Detergent Bubuk</p>
          <p class="price">Rp 26.500 (1,5 Kg)</p>
        </div>
        <div class="product-card">
          <img src="#" alt="Product" />
          <p>Jaz1 Detergent Bubuk</p>
          <p class="price">Rp 27.500 (1,6 Kg)</p>
        </div>
      </div>
    </>
  );
};

export default Products;
