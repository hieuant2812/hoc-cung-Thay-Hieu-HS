/* Chuyên đề hình học tự học – lớp 9 (KNTT): hệ thức lượng trong tam giác vuông, đường tròn, góc nội tiếp,
   tứ giác nội tiếp, tiếp tuyến và bài toán tổng hợp kiểu đề tuyển sinh lớp 10. Cấu trúc: xem assets/chuyende.js. */
(function (G) {
const R = String.raw;
(G.CHUYENDE_HINH = G.CHUYENDE_HINH || {})["9"] = { ten: "Hình học 9", cd: [

/* ================= CĐ 1 ================= */
{ ten: "Hệ thức lượng và tỉ số lượng giác nâng cao",
  mota: "Kết hợp các hệ thức trong tam giác vuông có đường cao và tỉ số lượng giác để chứng minh, tính toán.",
  kt: [
    R`Tam giác $ABC$ vuông tại $A$, đường cao $AH$: $AB^2=BH\cdot BC$, $AC^2=CH\cdot BC$, $AH^2=HB\cdot HC$, $AH\cdot BC=AB\cdot AC$, $\dfrac1{AH^2}=\dfrac1{AB^2}+\dfrac1{AC^2}$.`,
    R`$\sin B=\dfrac{AC}{BC}$, $\cos B=\dfrac{AB}{BC}$, $\tan B=\dfrac{AC}{AB}$; $\sin B=\cos C$, $\tan B=\cot C$.`,
    R`Cạnh góc vuông bằng cạnh huyền nhân sin góc đối (hoặc cos góc kề); bằng cạnh góc vuông kia nhân tan góc đối.`
  ],
  dang: [
  { ten: "Hệ thức trong tam giác vuông có đường cao",
    pp: [
      R`Xác định tam giác vuông và đường cao ứng với cạnh huyền; viết ngay các hệ thức có thể dùng.`,
      R`Với bài có hình chiếu của chân đường cao xuống hai cạnh góc vuông, dùng hệ thức hai lần (trong tam giác lớn và tam giác nhỏ).`,
      R`Biến đổi về cùng một đại lượng trung gian (thường là $AH$).`
    ],
    luuY: [
      R`$AB^2=BH\cdot BC$: $AB$ là cạnh góc vuông, $BH$ là **hình chiếu của chính nó** trên cạnh huyền (cùng đầu mút $B$).`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$, đường cao $AH$ với $BH=4$ cm, $CH=9$ cm. Kẻ $HE\perp AB$, $HF\perp AC$. a) Tính $AH$, $AB$, $AC$. b) Chứng minh $AE\cdot AB=AF\cdot AC$. c) Tính $EF$.`,
      hinh: R`\begin{tikzpicture}[scale=0.45]
\draw (0,6)--(-4,0)--(9,0)--cycle;
\draw (0,6)--(0,0);
\draw (0,0)--(-2.77,1.85);
\draw (0,0)--(2.77,4.15);
\draw (-2.77,1.85)--(2.77,4.15);
\node[above] at (0,6){$A$};
\node[below left] at (-4,0){$B$};
\node[below right] at (9,0){$C$};
\node[below] at (0,0){$H$};
\node[left] at (-2.77,1.85){$E$};
\node[right] at (2.77,4.15){$F$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Biết hai hình chiếu nên tính $AH$ trước bằng $AH^2=HB\cdot HC$. Câu b dùng hệ thức trong hai tam giác vuông nhỏ $AHB$, $AHC$.`,
        R`**Bước 1.** $AH^2=4\cdot9=36$, $AH=6$ cm. $BC=13$ cm. $AB^2=BH\cdot BC=52$, $AB=2\sqrt{13}$ cm; $AC^2=CH\cdot BC=117$, $AC=3\sqrt{13}$ cm.`,
        R`**Bước 2.** Trong $\triangle AHB$ vuông tại $H$, đường cao $HE$: $AH^2=AE\cdot AB$. Trong $\triangle AHC$ vuông tại $H$, đường cao $HF$: $AH^2=AF\cdot AC$. Vậy $AE\cdot AB=AF\cdot AC$ (câu b).`,
        R`**Bước 3.** Tứ giác $AEHF$ có ba góc vuông nên là hình chữ nhật, do đó $EF=AH=6$ cm.`,
        R`**Kết luận.** a) $AH=6$ cm, $AB=2\sqrt{13}$ cm, $AC=3\sqrt{13}$ cm; b) đúng; c) $EF=6$ cm.`
      ] },
    { muc: "VDC", de: R`Với hình ở Ví dụ 1 (tam giác $ABC$ vuông tại $A$, đường cao $AH$, $HE\perp AB$, $HF\perp AC$), chứng minh $BE\cdot CF\cdot BC=AH^3$.`,
      giai: [
        R`**Phân tích.** Biểu diễn $BE$, $CF$ qua $BH$, $CH$ và các cạnh, rồi dùng $AH^2=BH\cdot CH$, $AH\cdot BC=AB\cdot AC$.`,
        R`**Bước 1.** Trong $\triangle BHA$ vuông tại $H$, đường cao $HE$: $BH^2=BE\cdot BA$, nên $BE=\dfrac{BH^2}{AB}$. Tương tự $CF=\dfrac{CH^2}{AC}$.`,
        R`**Bước 2.** $BE\cdot CF=\dfrac{(BH\cdot CH)^2}{AB\cdot AC}=\dfrac{AH^4}{AB\cdot AC}$.`,
        R`**Bước 3.** $AB\cdot AC=AH\cdot BC$, nên $BE\cdot CF=\dfrac{AH^4}{AH\cdot BC}=\dfrac{AH^3}{BC}$, tức $BE\cdot CF\cdot BC=AH^3$.`,
        R`**Kết luận.** $BE\cdot CF\cdot BC=AH^3$. **Thử lại** với số liệu Ví dụ 1: $BE=\tfrac{16}{2\sqrt{13}}$, $CF=\tfrac{81}{3\sqrt{13}}$, $BE\cdot CF\cdot BC=\tfrac{8\cdot27}{13}\cdot13=216=6^3$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Tam giác $ABC$ vuông tại $A$, $AB=15$ cm, $AC=20$ cm, đường cao $AH$. Tính $BC$, $AH$, $BH$.`,
        goiY: R`$BC=25$ cm; $AH=\tfrac{15\cdot20}{25}=12$ cm; $BH=\tfrac{225}{25}=9$ cm.` },
      { muc: "VDC", de: R`Với hình ở Ví dụ 1, chứng minh $\dfrac{BE}{CF}=\left(\dfrac{AB}{AC}\right)^3$.`,
        goiY: R`$\tfrac{BE}{CF}=\tfrac{BH^2}{AB}\cdot\tfrac{AC}{CH^2}$, mà $BH=\tfrac{AB^2}{BC}$, $CH=\tfrac{AC^2}{BC}$. Thay vào được $\tfrac{AB^4}{AC^4}\cdot\tfrac{AC}{AB}=\left(\tfrac{AB}{AC}\right)^3$.` }
    ] },

  { ten: "Tỉ số lượng giác và bài toán thực tế",
    pp: [
      R`Vẽ hình, đánh dấu góc nhìn (góc nâng, góc hạ) và đoạn đã biết.`,
      R`Đặt ẩn cho đoạn cần tìm, viết tỉ số lượng giác ở từng tam giác vuông, lập phương trình.`,
      R`Tính bằng máy tính cầm tay, làm tròn theo yêu cầu.`
    ],
    luuY: [
      R`Kiểm tra máy tính đang ở chế độ **độ** (D), không phải radian.`
    ],
    vd: [
    { muc: "VD", de: R`Từ điểm $A$ trên mặt đất, nhìn đỉnh $T$ của một tháp với góc nâng $35^\circ$. Đi thẳng về phía tháp $20$ m đến điểm $B$, góc nâng là $50^\circ$. Tính chiều cao $CT$ của tháp (làm tròn đến mét).`,
      hinh: R`\begin{tikzpicture}[scale=1.0]
\draw (0,0)--(0,3.4);
\draw (0,0)--(4.85,0);
\draw (0,3.4)--(4.85,0);
\draw (0,3.4)--(2.85,0);
\node[above] at (0,3.4){$T$};
\node[below left] at (0,0){$C$};
\node[below] at (2.85,0){$B$};
\node[below right] at (4.85,0){$A$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Có hai tam giác vuông $TCA$, $TCB$ chung cạnh $CT=h$. Biểu diễn $CA$, $CB$ theo $h$ rồi dùng $CA-CB=20$.`,
        R`**Bước 1.** Trong $\triangle TCB$ vuông tại $C$: $CB=h\cdot\cot50^\circ$. Trong $\triangle TCA$: $CA=h\cdot\cot35^\circ$.`,
        R`**Bước 2.** $CA-CB=20$, nên $h(\cot35^\circ-\cot50^\circ)=20$.`,
        R`**Bước 3.** $\cot35^\circ\approx1{,}4281$, $\cot50^\circ\approx0{,}8391$, hiệu $\approx0{,}5890$. $h\approx\dfrac{20}{0{,}5890}\approx33{,}95$ m.`,
        R`**Kết luận.** Tháp cao khoảng $34$ m.`
      ] },
    { muc: "VDC", de: R`a) Chứng minh diện tích tam giác $ABC$ (góc $C$ nhọn) bằng $S=\dfrac12\,CA\cdot CB\cdot\sin C$. b) Áp dụng: hình bình hành $ABCD$ có $AB=8$ cm, $AD=5$ cm, $\widehat A=60^\circ$. Tính diện tích.`,
      giai: [
        R`**Phân tích.** Diện tích $=\tfrac12\cdot$ đáy $\cdot$ cao. Lấy đáy $CB$, đường cao từ $A$ tính bằng $\sin C$.`,
        R`**Bước 1.** Kẻ $AH\perp BC$. Trong $\triangle AHC$ vuông tại $H$: $AH=CA\cdot\sin C$.`,
        R`**Bước 2.** $S=\tfrac12\,CB\cdot AH=\tfrac12\,CA\cdot CB\cdot\sin C$ (câu a).`,
        R`**Bước 3 (câu b).** Đường chéo $BD$ chia hình bình hành thành hai tam giác bằng nhau. $S_{ABD}=\tfrac12\cdot8\cdot5\cdot\sin60^\circ=20\cdot\tfrac{\sqrt3}{2}=10\sqrt3$.`,
        R`**Bước 4.** $S_{ABCD}=2S_{ABD}=20\sqrt3\approx34{,}64$ cm$^2$.`,
        R`**Kết luận.** a) đúng; b) $S=20\sqrt3$ cm$^2$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Một chiếc thang dài $6$ m dựa vào tường, chân thang cách tường $2$ m. Tính góc giữa thang và mặt đất (làm tròn đến độ).`,
        goiY: R`$\cos\alpha=\tfrac26=\tfrac13$, $\alpha\approx71^\circ$.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ nhọn. Chứng minh $\dfrac{BC}{\sin A}=\dfrac{CA}{\sin B}$.`,
        goiY: R`Kẻ đường cao $CH$: $CH=CA\sin A=CB\sin B$. Suy ra $\tfrac{BC}{\sin A}=\tfrac{CA}{\sin B}$.` }
    ] }
  ] },

/* ================= CĐ 2 ================= */
{ ten: "Góc với đường tròn và tứ giác nội tiếp",
  mota: "Chứng minh tứ giác nội tiếp rồi khai thác các góc nội tiếp cùng chắn một cung.",
  kt: [
    R`Góc nội tiếp bằng nửa số đo cung bị chắn; các góc nội tiếp cùng chắn một cung thì bằng nhau; góc nội tiếp chắn nửa đường tròn là góc vuông.`,
    R`Góc tạo bởi tiếp tuyến và dây cung bằng góc nội tiếp cùng chắn cung đó.`,
    R`Tứ giác nội tiếp khi: tổng hai góc đối bằng $180^\circ$; hoặc hai đỉnh kề cùng nhìn cạnh nối hai đỉnh còn lại dưới hai góc bằng nhau (đặc biệt là góc vuông).`
  ],
  dang: [
  { ten: "Chứng minh tứ giác nội tiếp và khai thác góc",
    pp: [
      R`Tìm hai góc vuông cùng nhìn một đoạn (thường do đường cao tạo ra) hoặc hai góc đối có tổng $180^\circ$.`,
      R`Sau khi có tứ giác nội tiếp, viết các cặp góc nội tiếp cùng chắn một cung để chuyển góc.`
    ],
    luuY: [
      R`Hai góc vuông cùng nhìn $BC$ phải ở **cùng phía** đối với $BC$ (hai đỉnh kề), còn nếu ở khác phía thì dùng tổng hai góc đối $=180^\circ$.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ nhọn, các đường cao $BD$, $CE$ cắt nhau tại $H$. a) Chứng minh tứ giác $BCDE$ nội tiếp. b) Chứng minh tứ giác $ADHE$ nội tiếp. c) Chứng minh $\widehat{AED}=\widehat{ACB}$.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0.28,0.25) circle (3.18);
\draw (1.2,3.3)--(-2.6,-1.1)--(3,-1.4)--cycle;
\draw (-2.6,-1.1)--(2.18,0.73);
\draw (3,-1.4)--(-0.36,1.5);
\draw (2.18,0.73)--(-0.36,1.5);
\draw (1.2,3.3)--(0.95,-1.29);
\draw (2.18,0.73)--(0.95,-1.29);
\draw (-0.36,1.5)--(0.95,-1.29);
\fill (0.28,0.25) circle (2pt);
\node[above] at (1.2,3.3){$A$};
\node[below left] at (-2.6,-1.1){$B$};
\node[below right] at (3,-1.4){$C$};
\node[right] at (2.18,0.73){$D$};
\node[left] at (-0.36,1.5){$E$};
\node[below] at (1.04,0.29){$H$};
\node[below] at (0.95,-1.29){$K$};
\node[left] at (0.28,0.25){$O$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Các đường cao tạo ra nhiều góc vuông. Mỗi cặp góc vuông cùng nhìn một đoạn cho một tứ giác nội tiếp.`,
        R`**Bước 1 (a).** $\widehat{BDC}=\widehat{BEC}=90^\circ$, $D$, $E$ cùng phía với $BC$: $D$, $E$ cùng nằm trên đường tròn đường kính $BC$. Vậy $BCDE$ nội tiếp.`,
        R`**Bước 2 (b).** $\widehat{ADH}+\widehat{AEH}=90^\circ+90^\circ=180^\circ$: tứ giác $ADHE$ có tổng hai góc đối bằng $180^\circ$ nên nội tiếp (đường tròn đường kính $AH$).`,
        R`**Bước 3 (c).** $BCDE$ nội tiếp nên góc ngoài $\widehat{AED}$ bằng góc trong đối diện $\widehat{DCB}=\widehat{ACB}$.`,
        R`**Kết luận.** a), b), c) đều đúng. **Hệ quả:** $\triangle AED\backsim\triangle ACB$.`
      ] },
    { muc: "VDC", de: R`Với hình ở Ví dụ 1, gọi $K$ là chân đường cao kẻ từ $A$. Chứng minh $H$ là tâm đường tròn nội tiếp tam giác $DEK$.`,
      giai: [
        R`**Phân tích.** Tâm đường tròn nội tiếp là giao các phân giác. Chứng minh $DH$ là phân giác của $\widehat{EDK}$ (tương tự cho các đỉnh khác).`,
        R`**Bước 1.** Tứ giác $AEHD$ nội tiếp (Ví dụ 1): $\widehat{EDH}=\widehat{EAH}$ (cùng chắn cung $EH$). Mà $\widehat{EAH}=\widehat{BAK}=90^\circ-\widehat{ABC}$.`,
        R`**Bước 2.** Tứ giác $CDHK$ có $\widehat{HDC}+\widehat{HKC}=180^\circ$ nên nội tiếp: $\widehat{HDK}=\widehat{HCK}$ (cùng chắn cung $HK$). Mà $\widehat{HCK}=\widehat{ECB}=90^\circ-\widehat{ABC}$.`,
        R`**Bước 3.** Vậy $\widehat{EDH}=\widehat{HDK}$, tức $DH$ là phân giác của $\widehat{EDK}$.`,
        R`**Bước 4.** Lập luận tương tự: $EH$ là phân giác của $\widehat{DEK}$. Hai phân giác cắt nhau tại $H$.`,
        R`**Kết luận.** $H$ là tâm đường tròn nội tiếp $\triangle DEK$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho đường tròn $(O)$ đường kính $AB$, dây $CD$ vuông góc với $AB$ tại $H$. Lấy $M$ trên cung nhỏ $BC$, $AM$ cắt $CD$ tại $E$. Chứng minh tứ giác $BMEH$ nội tiếp.`,
        goiY: R`$\widehat{AMB}=90^\circ$ (chắn nửa đường tròn) nên $\widehat{EMB}=90^\circ$; $\widehat{EHB}=90^\circ$. Tổng hai góc đối bằng $180^\circ$.` },
      { muc: "VDC", de: R`Với hình ở Ví dụ 1, chứng minh $AH\cdot AK=AE\cdot AB$.`,
        goiY: R`Tứ giác $BKHE$ nội tiếp (hai góc vuông đối nhau): $\triangle AEH\backsim\triangle AKB$ (g.g), suy ra $\tfrac{AE}{AK}=\tfrac{AH}{AB}$.` }
    ] },

  { ten: R`Tiếp tuyến, cát tuyến và hệ thức $MA^2=MB\cdot MC$`,
    pp: [
      R`Từ góc tạo bởi tiếp tuyến và dây bằng góc nội tiếp, suy ra hai tam giác đồng dạng (g.g).`,
      R`Từ hai tam giác đồng dạng suy ra hệ thức tích, rồi dùng hệ thức này để chứng minh tứ giác nội tiếp mới.`
    ],
    luuY: [
      R`Trong $MA^2=MB\cdot MC$, $B$ và $C$ là hai giao điểm của cát tuyến, tính từ $M$, không phải $MB\cdot BC$.`
    ],
    vd: [
    { muc: "VD", de: R`Từ điểm $M$ nằm ngoài đường tròn $(O)$ kẻ tiếp tuyến $MA$ ($A$ là tiếp điểm) và cát tuyến $MBC$ ($B$ nằm giữa $M$ và $C$). a) Chứng minh $MA^2=MB\cdot MC$. b) Cho $MB=4$ cm, $BC=5$ cm. Tính $MA$.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0,0) circle (2);
\draw (5.5,0)--(0.73,1.86);
\draw (5.5,0)--(-1.54,-1.28);
\draw (0.73,1.86)--(1.89,-0.66);
\draw (0.73,1.86)--(-1.54,-1.28);
\draw[dashed] (0,0)--(0.73,1.86);
\fill (0,0) circle (2pt);
\node[left] at (0,0){$O$};
\node[right] at (5.5,0){$M$};
\node[above] at (0.73,1.86){$A$};
\node[above right] at (1.89,-0.66){$B$};
\node[below left] at (-1.54,-1.28){$C$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $MA^2=MB\cdot MC\iff\tfrac{MA}{MB}=\tfrac{MC}{MA}$: xét $\triangle MAB$ và $\triangle MCA$.`,
        R`**Bước 1.** $\widehat{MAB}$ là góc tạo bởi tiếp tuyến $MA$ và dây $AB$, $\widehat{MCA}=\widehat{BCA}$ là góc nội tiếp, cùng chắn cung $AB$. Vậy $\widehat{MAB}=\widehat{MCA}$.`,
        R`**Bước 2.** $\triangle MAB$ và $\triangle MCA$ có chung góc $M$ và $\widehat{MAB}=\widehat{MCA}$ nên đồng dạng (g.g): $\dfrac{MA}{MC}=\dfrac{MB}{MA}$, tức $MA^2=MB\cdot MC$.`,
        R`**Bước 3 (câu b).** $MC=4+5=9$ cm, $MA^2=36$, $MA=6$ cm.`,
        R`**Kết luận.** a) đúng; b) $MA=6$ cm.`
      ] },
    { muc: "VDC", de: R`Từ điểm $M$ nằm ngoài $(O)$ kẻ hai tiếp tuyến $MA$, $MB$ và cát tuyến $MCD$ ($C$ nằm giữa $M$, $D$). Gọi $H$ là giao điểm của $OM$ và $AB$. Chứng minh $MC\cdot MD=MH\cdot MO$, rồi suy ra tứ giác $CHOD$ nội tiếp.`,
      hinh: R`\begin{tikzpicture}[scale=0.75]
\draw (0,0) circle (2);
\draw (5,0)--(0.8,1.83);
\draw (5,0)--(0.8,-1.83);
\draw (0.8,1.83)--(0.8,-1.83);
\draw (5,0)--(-1.61,1.19);
\draw (0,0)--(5,0);
\draw (1.92,0.55)--(0.8,0);
\draw (0,0)--(-1.61,1.19);
\fill (0,0) circle (2pt);
\node[below left] at (0,0){$O$};
\node[right] at (5,0){$M$};
\node[above] at (0.8,1.83){$A$};
\node[below] at (0.8,-1.83){$B$};
\node[below right] at (0.8,0){$H$};
\node[above right] at (1.92,0.55){$C$};
\node[above left] at (-1.61,1.19){$D$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Cả $MC\cdot MD$ và $MH\cdot MO$ đều bằng $MA^2$. Từ đẳng thức tích suy ra hai tam giác đồng dạng có góc bằng nhau để có tứ giác nội tiếp.`,
        R`**Bước 1.** Theo Ví dụ 1: $MA^2=MC\cdot MD$.`,
        R`**Bước 2.** $MA=MB$, $OA=OB$ nên $OM$ là trung trực của $AB$: $AH\perp OM$. Trong $\triangle MAO$ vuông tại $A$, đường cao $AH$: $MA^2=MH\cdot MO$. Vậy $MC\cdot MD=MH\cdot MO$.`,
        R`**Bước 3.** Từ đó $\dfrac{MC}{MO}=\dfrac{MH}{MD}$. $\triangle MCH$ và $\triangle MOD$ có chung góc $M$ nên đồng dạng (c.g.c), suy ra $\widehat{MHC}=\widehat{MDO}$.`,
        R`**Bước 4.** $\widehat{MHC}$ là góc ngoài tại $H$ của tứ giác $CHOD$, bằng góc trong đối diện $\widehat{CDO}$. Do đó tứ giác $CHOD$ nội tiếp.`,
        R`**Kết luận.** $MC\cdot MD=MH\cdot MO$ và $CHOD$ nội tiếp.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Từ $M$ ngoài $(O;3\text{ cm})$, $OM=5$ cm, kẻ hai tiếp tuyến $MA$, $MB$. Tính $MA$ và $AB$.`,
        goiY: R`$MA=\sqrt{25-9}=4$ cm. $AH=\tfrac{MA\cdot OA}{OM}=\tfrac{12}5$ cm, $AB=2AH=4{,}8$ cm.` },
      { muc: "VDC", de: R`Với hình ở Ví dụ 2, chứng minh $\widehat{AHC}=\widehat{AHD}$ (tức $HA$ là phân giác của $\widehat{CHD}$).`,
        goiY: R`Từ $CHOD$ nội tiếp và $OC=OD$: $\widehat{OHD}=\widehat{OCD}=\widehat{ODC}=\widehat{MHC}$. Hai góc $\widehat{MHC}$ và $\widehat{OHD}$ bằng nhau, mà $AH\perp MO$, nên $\widehat{AHC}=90^\circ-\widehat{MHC}=90^\circ-\widehat{OHD}=\widehat{AHD}$.` }
    ] }
  ] },

/* ================= CĐ 3 ================= */
{ ten: "Tiếp tuyến của đường tròn",
  mota: "Chứng minh một đường thẳng là tiếp tuyến; dùng tính chất hai tiếp tuyến cắt nhau.",
  kt: [
    R`Đường thẳng $d$ là tiếp tuyến của $(O)$ tại $A$ khi $A\in(O)$ và $d\perp OA$.`,
    R`Hai tiếp tuyến cắt nhau tại $M$: $MA=MB$, $MO$ là phân giác của $\widehat{AMB}$ và $\widehat{AOB}$.`,
    R`Đường tròn nội tiếp tam giác tiếp xúc ba cạnh; độ dài tiếp tuyến từ đỉnh: $AE=AF=p-a$, $BD=BF=p-b$, $CD=CE=p-c$ ($p$ là nửa chu vi).`
  ],
  dang: [
  { ten: "Chứng minh một đường thẳng là tiếp tuyến",
    pp: [
      R`Chỉ ra điểm chung $A$ nằm trên đường tròn, rồi chứng minh bán kính $OA$ vuông góc với đường thẳng.`,
      R`Thường dùng hai tam giác bằng nhau (c.c.c) để chuyển một góc vuông có sẵn sang góc $\widehat{OAx}$.`
    ],
    luuY: [
      R`Phải nói rõ điểm tiếp xúc thuộc đường tròn; chỉ chứng minh vuông góc là chưa đủ.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$. Đường tròn tâm $O$ đường kính $AB$ cắt $BC$ tại $D$. Gọi $M$ là trung điểm của $AC$. Chứng minh $MD$ là tiếp tuyến của $(O)$.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0,2) circle (2);
\draw (0,0)--(0,4)--(5,0)--cycle;
\draw (2.5,0)--(1.95,2.44);
\draw (0,0)--(1.95,2.44);
\draw (0,2)--(1.95,2.44);
\fill (0,2) circle (2pt);
\node[below left] at (0,0){$A$};
\node[above] at (0,4){$B$};
\node[below right] at (5,0){$C$};
\node[left] at (0,2){$O$};
\node[above right] at (1.95,2.44){$D$};
\node[below] at (2.5,0){$M$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $D$ đã thuộc $(O)$. Cần $\widehat{ODM}=90^\circ$. Góc vuông có sẵn là $\widehat{OAM}$ ($AC\perp AB$): chuyển nó sang $\widehat{ODM}$ qua hai tam giác bằng nhau.`,
        R`**Bước 1.** $\widehat{ADB}=90^\circ$ (chắn nửa đường tròn), nên $\triangle ADC$ vuông tại $D$, trung tuyến $DM=\tfrac{AC}2=MA$.`,
        R`**Bước 2.** $\triangle OAM$ và $\triangle ODM$: $OA=OD$ (bán kính), $MA=MD$, $OM$ chung. Vậy $\triangle OAM=\triangle ODM$ (c.c.c).`,
        R`**Bước 3.** Suy ra $\widehat{ODM}=\widehat{OAM}=90^\circ$, tức $MD\perp OD$ tại $D\in(O)$.`,
        R`**Kết luận.** $MD$ là tiếp tuyến của $(O)$ tại $D$.`
      ] },
    { muc: "VDC", de: R`Cho nửa đường tròn tâm $O$ đường kính $AB=2R$. Kẻ các tiếp tuyến $Ax$, $By$ (cùng phía với nửa đường tròn). Tiếp tuyến tại điểm $M$ trên nửa đường tròn cắt $Ax$, $By$ tại $C$, $D$. Chứng minh: a) $CD=AC+BD$; b) $\widehat{COD}=90^\circ$; c) $AC\cdot BD=R^2$.`,
      hinh: R`\begin{tikzpicture}[scale=0.75]
\draw (2,0) arc (0:180:2);
\draw (-2,0)--(2,0);
\draw (-2,0)--(-2,3.46);
\draw (2,0)--(2,1.15);
\draw (-2,3.46)--(2,1.15);
\draw (0,0)--(-2,3.46);
\draw (0,0)--(2,1.15);
\draw (0,0)--(1,1.73);
\fill (0,0) circle (2pt);
\node[below left] at (-2,0){$A$};
\node[below right] at (2,0){$B$};
\node[below] at (0,0){$O$};
\node[above right] at (1,1.73){$M$};
\node[left] at (-2,3.46){$C$};
\node[right] at (2,1.15){$D$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Dùng tính chất hai tiếp tuyến cắt nhau tại $C$ và tại $D$; sau đó $\triangle COD$ vuông với đường cao $OM$.`,
        R`**Bước 1 (a).** $CA$, $CM$ là hai tiếp tuyến từ $C$: $CA=CM$. Tương tự $DB=DM$. Vậy $CD=CM+MD=AC+BD$.`,
        R`**Bước 2 (b).** $OC$ là phân giác của $\widehat{AOM}$, $OD$ là phân giác của $\widehat{MOB}$. Hai góc $\widehat{AOM}$, $\widehat{MOB}$ kề bù nên $\widehat{COD}=\tfrac12\cdot180^\circ=90^\circ$.`,
        R`**Bước 3 (c).** $\triangle COD$ vuông tại $O$, $OM\perp CD$ (tiếp tuyến) nên $OM$ là đường cao: $OM^2=MC\cdot MD=AC\cdot BD$. Mà $OM=R$, nên $AC\cdot BD=R^2$.`,
        R`**Kết luận.** a), b), c) đều đúng. **Nhận xét:** tích $AC\cdot BD$ không đổi khi $M$ di chuyển.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho $(O;R)$, dây $AB$ không qua tâm. Qua $O$ kẻ đường vuông góc với $AB$ cắt tiếp tuyến tại $A$ ở $C$. Chứng minh $CB$ là tiếp tuyến của $(O)$.`,
        goiY: R`$OC$ là trung trực của $AB$, nên $CA=CB$. $\triangle OAC=\triangle OBC$ (c.c.c), $\widehat{OBC}=\widehat{OAC}=90^\circ$.` },
      { muc: "VDC", de: R`Với hình ở Ví dụ 2, cho $R=5$ cm và $AC=2$ cm. Tính $BD$ và diện tích hình thang $ABDC$.`,
        goiY: R`$BD=\tfrac{R^2}{AC}=12{,}5$ cm. $S=\tfrac{(AC+BD)\cdot AB}{2}=\tfrac{14{,}5\cdot10}{2}=72{,}5$ cm$^2$.` }
    ] },

  { ten: "Hai tiếp tuyến cắt nhau, đường tròn nội tiếp",
    pp: [
      R`Đặt các đoạn tiếp tuyến bằng nhau từ mỗi đỉnh là $x$, $y$, $z$; lập hệ từ độ dài các cạnh.`,
      R`Bán kính đường tròn nội tiếp: $r=\dfrac{S}{p}$.`
    ],
    luuY: [
      R`Đoạn tiếp tuyến từ $A$ bằng $p-a$ với $a$ là cạnh **đối diện** $A$.`
    ],
    vd: [
    { muc: "VD", de: R`Từ $M$ nằm ngoài $(O;R)$ kẻ hai tiếp tuyến $MA$, $MB$. Cho $R=3$ cm, $OM=5$ cm. Gọi $H$ là giao điểm của $OM$ và $AB$. Tính $MA$, $OH$, $AB$.`,
      giai: [
        R`**Phân tích.** $\triangle MAO$ vuông tại $A$ với đường cao $AH$.`,
        R`**Bước 1.** $MA=\sqrt{OM^2-OA^2}=\sqrt{25-9}=4$ cm.`,
        R`**Bước 2.** $OM$ là trung trực của $AB$ nên $AH\perp OM$. $OA^2=OH\cdot OM$, nên $OH=\dfrac95=1{,}8$ cm.`,
        R`**Bước 3.** $AH=\dfrac{OA\cdot MA}{OM}=\dfrac{12}{5}=2{,}4$ cm, $AB=2AH=4{,}8$ cm.`,
        R`**Kết luận.** $MA=4$ cm, $OH=1{,}8$ cm, $AB=4{,}8$ cm.`
      ] },
    { muc: "VDC", de: R`Tam giác $ABC$ có $AB=13$ cm, $BC=14$ cm, $CA=15$ cm. Đường tròn $(I)$ nội tiếp tam giác tiếp xúc $BC$, $CA$, $AB$ tại $D$, $E$, $F$. a) Tính $BD$, $CD$, $AE$. b) Tính diện tích tam giác và bán kính $r$.`,
      hinh: R`\begin{tikzpicture}[scale=0.33]
\draw (6,4) circle (4);
\draw (5,12)--(0,0)--(14,0)--cycle;
\draw (6,4)--(6,0);
\draw (6,4)--(9.2,6.4);
\draw (6,4)--(2.31,5.54);
\fill (6,4) circle (2pt);
\node[above] at (5,12){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (14,0){$C$};
\node[right] at (6,4){$I$};
\node[below] at (6,0){$D$};
\node[right] at (9.2,6.4){$E$};
\node[left] at (2.31,5.54){$F$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Đặt $AE=AF=x$, $BF=BD=y$, $CD=CE=z$ rồi giải hệ. Diện tích tính qua đường cao kẻ từ $A$.`,
        R`**Bước 1.** $x+y=13$, $y+z=14$, $z+x=15$. Cộng lại: $x+y+z=21$. Suy ra $x=7$, $y=6$, $z=8$: $BD=6$ cm, $CD=8$ cm, $AE=7$ cm.`,
        R`**Bước 2.** Kẻ $AK\perp BC$, đặt $BK=t$: $13^2-t^2=15^2-(14-t)^2$, nên $169-t^2=225-196+28t-t^2$, $t=5$. $AK=\sqrt{169-25}=12$ cm.`,
        R`**Bước 3.** $S=\tfrac12\cdot14\cdot12=84$ cm$^2$. Nửa chu vi $p=21$ cm, $r=\dfrac{S}{p}=\dfrac{84}{21}=4$ cm.`,
        R`**Kết luận.** $BD=6$, $CD=8$, $AE=7$ (cm); $S=84$ cm$^2$, $r=4$ cm.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Tam giác $ABC$ vuông tại $A$, $AB=6$ cm, $AC=8$ cm. Tính bán kính đường tròn nội tiếp.`,
        goiY: R`$BC=10$, $p=12$, $S=24$, $r=2$ cm. (Hoặc $r=\tfrac{AB+AC-BC}{2}$.)` },
      { muc: "VDC", de: R`Chứng minh với tam giác $ABC$ vuông tại $A$, bán kính đường tròn nội tiếp $r=\dfrac{AB+AC-BC}{2}$.`,
        goiY: R`Tứ giác $AEIF$ là hình vuông cạnh $r$, nên $r=AE=p-a=\tfrac{AB+AC-BC}{2}$.` }
    ] }
  ] },

/* ================= CĐ 4 ================= */
{ ten: "Cực trị trong đường tròn và bài toán tổng hợp",
  mota: "Dạng câu cuối của đề tuyển sinh lớp 10: nhiều ý nối tiếp, ý sau dùng kết quả ý trước.",
  kt: [
    R`Trong một đường tròn, đường kính là dây lớn nhất; dây càng gần tâm thì càng dài.`,
    R`Dây qua điểm $I$ cố định ngắn nhất khi vuông góc với $OI$.`,
    R`Với hai số $a$, $b$: $(a+b)^2\le2(a^2+b^2)$, dấu bằng khi $a=b$; $ab\le\dfrac{a^2+b^2}2$.`
  ],
  dang: [
  { ten: "Dây cung lớn nhất, nhỏ nhất; diện tích, chu vi lớn nhất",
    pp: [
      R`Dùng khoảng cách từ tâm đến dây: dây $=2\sqrt{R^2-d^2}$, $d$ càng nhỏ dây càng dài.`,
      R`Biểu diễn đại lượng cần tìm theo một đoạn thay đổi rồi so sánh với đoạn cố định (bán kính, đường kính).`
    ],
    luuY: [
      R`Khi đếm số dây có độ dài cho trước, nhớ mỗi độ dài (khác dây nhỏ nhất và đường kính) cho **hai** dây đối xứng qua $OI$.`
    ],
    vd: [
    { muc: "VD", de: R`Cho đường tròn $(O;5\text{ cm})$ và điểm $I$ với $OI=3$ cm. a) Tính độ dài dây ngắn nhất và dài nhất đi qua $I$. b) Có bao nhiêu dây đi qua $I$ có độ dài là số nguyên (cm)?`,
      hinh: R`\begin{tikzpicture}[scale=0.4]
\draw (0,0) circle (5);
\draw (3,4)--(3,-4);
\draw (0,0)--(3,0);
\draw (0,0)--(3,4);
\draw[dashed] (0,0)--(3,0);
\fill (0,0) circle (2pt);
\fill (3,0) circle (2pt);
\node[left] at (0,0){$O$};
\node[below right] at (3,0){$I$};
\node[above right] at (3,4){$P$};
\node[below right] at (3,-4){$Q$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Mọi dây qua $I$ có khoảng cách tới tâm $d\le OI=3$. Dây ngắn nhất khi $d=3$ (dây vuông góc $OI$), dài nhất khi $d=0$ (đường kính).`,
        R`**Bước 1.** Dây $PQ\perp OI$ tại $I$: $IP=\sqrt{25-9}=4$, $PQ=8$ cm (ngắn nhất).`,
        R`**Bước 2.** Dây dài nhất là đường kính đi qua $I$: $10$ cm.`,
        R`**Bước 3.** Độ dài dây qua $I$ chạy từ $8$ đến $10$. Độ dài $8$: một dây; độ dài $9$: hai dây (đối xứng qua $OI$); độ dài $10$: một dây.`,
        R`**Kết luận.** a) Ngắn nhất $8$ cm, dài nhất $10$ cm; b) có $4$ dây.`
      ] },
    { muc: "VDC", de: R`Cho nửa đường tròn tâm $O$ đường kính $AB=2R$, $M$ di động trên nửa đường tròn ($M\ne A$, $B$). Tìm vị trí của $M$ để: a) diện tích $\triangle MAB$ lớn nhất; b) chu vi $\triangle MAB$ lớn nhất.`,
      giai: [
        R`**Phân tích.** $\widehat{AMB}=90^\circ$ nên $MA^2+MB^2=AB^2=4R^2$ không đổi. Diện tích phụ thuộc đường cao $MH$; chu vi phụ thuộc $MA+MB$.`,
        R`**Bước 1 (a).** Kẻ $MH\perp AB$. $MH\le MO=R$, nên $S=\tfrac12\cdot AB\cdot MH\le\tfrac12\cdot2R\cdot R=R^2$. Dấu bằng khi $H\equiv O$, tức $M$ là điểm chính giữa của nửa đường tròn.`,
        R`**Bước 2 (b).** $(MA+MB)^2\le2(MA^2+MB^2)=8R^2$, nên $MA+MB\le2\sqrt2R$. Chu vi $\le2R+2\sqrt2R$.`,
        R`**Bước 3.** Dấu bằng khi $MA=MB$, tức $M$ là điểm chính giữa của nửa đường tròn.`,
        R`**Kết luận.** Cả hai đạt lớn nhất khi $M$ là điểm chính giữa cung $AB$: $S_{\max}=R^2$, chu vi lớn nhất $2R(1+\sqrt2)$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho $(O;13\text{ cm})$, điểm $I$ với $OI=5$ cm. Tính độ dài dây ngắn nhất qua $I$.`,
        goiY: R`$2\sqrt{169-25}=24$ cm.` },
      { muc: "VDC", de: R`Cho đường tròn $(O;R)$, dây $AB$ cố định không qua tâm. Điểm $M$ di động trên cung lớn $AB$. Tìm vị trí $M$ để diện tích $\triangle MAB$ lớn nhất.`,
        goiY: R`Đáy $AB$ cố định; đường cao từ $M$ lớn nhất khi $M$ là điểm chính giữa cung lớn $AB$ (giao của trung trực $AB$ với cung lớn).` }
    ] },

  { ten: "Bài toán tổng hợp nhiều ý (đề tuyển sinh 10)",
    pp: [
      R`Đọc hết các ý trước khi giải: ý sau thường dùng kết quả của ý trước.`,
      R`Ý a thường là tứ giác nội tiếp; ý b là hệ thức tích (tam giác đồng dạng); ý c, d là song song, vuông góc, đoạn thẳng không đổi.`,
      R`Với đoạn thẳng "không đổi", tìm một đoạn bằng nó gắn với yếu tố cố định (tâm, dây cố định).`
    ],
    luuY: [
      R`Khi dùng kết quả ý trước, ghi rõ "theo câu a" để người chấm theo dõi được.`
    ],
    vd: [
    { muc: "VDC", de: R`Cho đường tròn $(O)$, dây $BC$ cố định không qua tâm, $A$ di động trên cung lớn $BC$ sao cho tam giác $ABC$ nhọn. Các đường cao $BD$, $CE$ cắt nhau tại $H$; $M$ là trung điểm $BC$; $AK$ là đường kính của $(O)$. a) Chứng minh $BHCK$ là hình bình hành. b) Chứng minh $AH=2OM$. c) Suy ra $AH$ có độ dài không đổi.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0.28,0.25) circle (3.18);
\draw (1.2,3.3)--(-2.6,-1.1)--(3,-1.4)--cycle;
\draw (-2.6,-1.1)--(1.04,0.29);
\draw (3,-1.4)--(1.04,0.29);
\draw (1.2,3.3)--(-0.64,-2.79);
\draw (-2.6,-1.1)--(-0.64,-2.79);
\draw (3,-1.4)--(-0.64,-2.79);
\draw (1.2,3.3)--(1.04,0.29);
\draw (0.28,0.25)--(0.2,-1.25);
\fill (0.28,0.25) circle (2pt);
\fill (1.04,0.29) circle (2pt);
\node[above] at (1.2,3.3){$A$};
\node[below left] at (-2.6,-1.1){$B$};
\node[below right] at (3,-1.4){$C$};
\node[left] at (1.04,0.29){$H$};
\node[right] at (0.28,0.25){$O$};
\node[above] at (0.2,-1.25){$M$};
\node[below] at (-0.64,-2.79){$K$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $AH$ và $OM$ liên hệ qua đường trung bình của $\triangle AHK$ nếu $M$ là trung điểm $HK$, tức $BHCK$ là hình bình hành.`,
        R`**Bước 1.** $\widehat{ABK}=90^\circ$ (chắn nửa đường tròn) nên $KB\perp AB$; mà $CH\perp AB$, do đó $KB\parallel CH$. Tương tự $\widehat{ACK}=90^\circ$ nên $KC\parallel BH$.`,
        R`**Bước 2 (a).** Tứ giác $BHCK$ có hai cặp cạnh đối song song nên là hình bình hành.`,
        R`**Bước 3 (b).** Hai đường chéo $BC$, $HK$ cắt nhau tại trung điểm $M$ của $BC$, nên $M$ là trung điểm $HK$. Trong $\triangle AHK$: $O$, $M$ là trung điểm $AK$, $HK$, nên $OM$ là đường trung bình: $AH=2OM$.`,
        R`**Bước 4 (c).** $BC$ cố định nên trung điểm $M$ cố định, $OM$ không đổi, suy ra $AH=2OM$ không đổi.`,
        R`**Kết luận.** a), b) đúng; c) $AH$ không đổi khi $A$ di động. **Ví dụ số:** $R=5$ cm, $BC=8$ cm thì $OM=3$ cm, $AH=6$ cm.`
      ] },
    { muc: "VDC", de: R`Tiếp tục hình trên (tam giác $ABC$ nhọn nội tiếp $(O)$, đường cao $BD$, $CE$). Chứng minh $DE\perp OA$.`,
      giai: [
        R`**Phân tích.** Kẻ tiếp tuyến $Ax$ tại $A$ thì $Ax\perp OA$. Chỉ cần chứng minh $Ax\parallel DE$, bằng một cặp góc so le trong.`,
        R`**Bước 1.** Kẻ tiếp tuyến $Ax$ của $(O)$ tại $A$ (tia $Ax$ nằm khác phía $C$ đối với $AB$). Góc tạo bởi tiếp tuyến và dây: $\widehat{xAB}=\widehat{ACB}$ (cùng chắn cung $AB$).`,
        R`**Bước 2.** Tứ giác $BCDE$ nội tiếp (hai góc vuông cùng nhìn $BC$) nên $\widehat{AED}=\widehat{ACB}$ (góc ngoài bằng góc trong đối diện).`,
        R`**Bước 3.** Vậy $\widehat{xAB}=\widehat{AED}$, hai góc ở vị trí so le trong nên $Ax\parallel DE$.`,
        R`**Bước 4.** $Ax\perp OA$ nên $DE\perp OA$.`,
        R`**Kết luận.** $DE\perp OA$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Với hình ở Ví dụ 1, cho $(O;5\text{ cm})$ và $BC=6$ cm. Tính $AH$.`,
        goiY: R`$OM=\sqrt{25-9}=4$ cm, $AH=2OM=8$ cm.` },
      { muc: "VDC", de: R`Với hình ở Ví dụ 1, gọi $G$ là trọng tâm $\triangle ABC$. Chứng minh $H$, $G$, $O$ thẳng hàng và $HG=2GO$.`,
        goiY: R`$AH\parallel OM$ (cùng vuông góc với $BC$) và $AH=2OM$. Gọi $G'$ là giao điểm của $HO$ và $AM$: $\triangle G'AH\backsim\triangle G'MO$ tỉ số $2$, nên $AG'=2G'M$, tức $G'\equiv G$, và $HG=2GO$.` }
    ] }
  ] }
] };
})(window);
