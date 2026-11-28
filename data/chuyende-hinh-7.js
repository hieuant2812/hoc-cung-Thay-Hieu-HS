/* Chuyên đề hình học tự học – lớp 7 (KNTT): các dạng nâng cao của chương IV (tam giác bằng nhau) và chương IX (quan hệ trong tam giác).
   Cấu trúc: xem assets/chuyende.js. Mọi lời giải đã được kiểm lại; số liệu dựng mới, không lấy từ đề cương. */
(function (G) {
const R = String.raw;
(G.CHUYENDE_HINH = G.CHUYENDE_HINH || {})["7"] = { ten: "Hình học 7", cd: [

/* ================= CĐ 1 ================= */
{ ten: "Dựng hình phụ để chứng minh hai tam giác bằng nhau",
  mota: "Khi đề bài chưa có sẵn hai tam giác bằng nhau, em phải tự vẽ thêm điểm, đoạn thẳng để tạo ra chúng.",
  kt: [
    R`Ba trường hợp bằng nhau của tam giác: c.c.c, c.g.c, g.c.g. Với tam giác vuông có thêm: cạnh huyền – góc nhọn, cạnh huyền – cạnh góc vuông.`,
    R`Hai tam giác bằng nhau thì các cạnh tương ứng, các góc tương ứng bằng nhau. Từ hai góc so le trong (hoặc đồng vị) bằng nhau suy ra hai đường thẳng song song.`,
    R`Hai cách vẽ thêm hay dùng: **nhân đôi trung tuyến** (kéo dài $AM$ một đoạn $MD=MA$) và **dựng tam giác đều** trên một cạnh có sẵn.`,
    R`Trong tam giác vuông có một góc $30^\circ$, cạnh đối diện góc $30^\circ$ bằng nửa cạnh huyền (chứng minh ở Dạng 2).`
  ],
  dang: [
  { ten: "Nhân đôi đường trung tuyến",
    pp: [
      R`Khi đề có **trung điểm** $M$ của $BC$ và cần so sánh, chuyển cạnh $AB$ sang chỗ khác: trên tia đối của tia $MA$ lấy $D$ sao cho $MD=MA$.`,
      R`Khi đó $\triangle AMB=\triangle DMC$ (c.g.c), suy ra $CD=AB$ và $CD\parallel AB$.`,
      R`Dùng $CD\parallel AB$ để tính góc $\widehat{ACD}=180^\circ-\widehat{BAC}$ (hai góc trong cùng phía), rồi tìm thêm một cặp tam giác bằng nhau mới.`
    ],
    luuY: [
      R`Phải nói rõ $D$ nằm trên **tia đối** của tia $MA$, nếu không thì $M$ chưa chắc là trung điểm của $AD$.`,
      R`Khi viết hai tam giác bằng nhau phải viết đúng thứ tự đỉnh tương ứng: $\triangle AMB=\triangle DMC$ (không phải $\triangle AMB=\triangle CMD$).`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$, $M$ là trung điểm của $BC$. Biết $AM=\dfrac{BC}{2}$. Chứng minh $\widehat{BAC}=90^\circ$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(0,3)--(4,0)--cycle; \draw[dashed] (0,0)--(4,3)--(4,0); \draw (0,3)--(4,3);
\fill (2,1.5) circle (2pt);
\node[below left] at (0,0){$A$}; \node[above left] at (0,3){$B$}; \node[below right] at (4,0){$C$}; \node[above right] at (4,3){$D$}; \node[above] at (2,1.6){$M$};
\end{tikzpicture}`,
      chuThich: R`Kéo dài $AM$ thêm một đoạn $MD=MA$.`,
      giai: [
        R`**Phân tích.** Ta cần chứng minh một góc bằng $90^\circ$. Giả thiết $AM=\tfrac{BC}{2}$ gợi ý nhân đôi $AM$: khi đó $AD=2AM=BC$, ta có thêm một đoạn bằng $BC$ để so sánh tam giác.`,
        R`**Bước 1.** Trên tia đối của tia $MA$ lấy $D$ sao cho $MD=MA$. Xét $\triangle AMB$ và $\triangle DMC$: $MA=MD$, $\widehat{AMB}=\widehat{DMC}$ (đối đỉnh), $MB=MC$. Vậy $\triangle AMB=\triangle DMC$ (c.g.c).`,
        R`**Bước 2.** Suy ra $CD=AB$ và $\widehat{MAB}=\widehat{MDC}$. Hai góc này ở vị trí so le trong nên $CD\parallel AB$. Do đó $\widehat{BAC}+\widehat{ACD}=180^\circ$ (hai góc trong cùng phía).`,
        R`**Bước 3.** $AD=2AM=BC$. Xét $\triangle BAC$ và $\triangle DCA$: $AB=CD$ (Bước 2), $BC=DA$ (vừa chứng minh), $AC$ chung. Vậy $\triangle BAC=\triangle DCA$ (c.c.c), suy ra $\widehat{BAC}=\widehat{DCA}$.`,
        R`**Bước 4.** Từ $\widehat{BAC}+\widehat{ACD}=180^\circ$ và $\widehat{BAC}=\widehat{ACD}$ ta được $2\widehat{BAC}=180^\circ$, tức $\widehat{BAC}=90^\circ$.`,
        R`**Kết luận.** $\widehat{BAC}=90^\circ$. **Nhận xét:** đây là cách nhận biết tam giác vuông: trung tuyến bằng nửa cạnh ứng với nó.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ có ba góc nhọn. Về phía ngoài tam giác, dựng tam giác $ABD$ vuông cân tại $A$ và tam giác $ACE$ vuông cân tại $A$. Gọi $M$ là trung điểm của $BC$. Chứng minh $DE=2AM$ và $AM\perp DE$.`,
      hinh: R`\begin{tikzpicture}[scale=0.75]
\draw (0,3)--(-1.5,0)--(2.5,0)--cycle; \draw (0,3)--(-3,4.5)--(-1.5,0); \draw (0,3)--(3,5.5)--(2.5,0); \draw (-3,4.5)--(3,5.5);
\draw[dashed] (0.5,0)--(1,-3)--(2.5,0); \draw[dashed] (0,3)--(0.5,0); \draw[dashed] (0,3)--(-0.32,4.95);
\node[right] at (0.05,3.05){$A$}; \node[below left] at (-1.5,0){$B$}; \node[below right] at (2.5,0){$C$}; \node[left] at (-3,4.5){$D$}; \node[right] at (3,5.5){$E$};
\node[below] at (0.45,-0.05){$M$}; \node[below] at (1,-3){$F$}; \node[above] at (-0.32,5){$H$};
\end{tikzpicture}`,
      chuThich: R`Nhân đôi trung tuyến $AM$ thành $AF$; $H$ là giao điểm của $MA$ với $DE$.`,
      giai: [
        R`**Phân tích.** $2AM$ là độ dài của đoạn $AF$ khi nhân đôi trung tuyến. Vậy cần chứng minh $AF=DE$, tức là tìm hai tam giác bằng nhau chứa $AF$ và $DE$: đó là $\triangle ACF$ và $\triangle EAD$.`,
        R`**Bước 1.** Trên tia đối của tia $MA$ lấy $F$ sao cho $MF=MA$. Như Ví dụ 1: $\triangle AMB=\triangle FMC$ (c.g.c) nên $CF=AB$ và $CF\parallel AB$, do đó $\widehat{ACF}=180^\circ-\widehat{BAC}$.`,
        R`**Bước 2.** Quanh đỉnh $A$ có bốn góc $\widehat{BAC}$, $\widehat{CAE}=90^\circ$, $\widehat{EAD}$, $\widehat{DAB}=90^\circ$ ghép thành một vòng $360^\circ$. Suy ra $\widehat{DAE}=360^\circ-90^\circ-90^\circ-\widehat{BAC}=180^\circ-\widehat{BAC}$. Vậy $\widehat{ACF}=\widehat{EAD}$.`,
        R`**Bước 3.** Xét $\triangle ACF$ và $\triangle EAD$: $AC=EA$ (tam giác $ACE$ vuông cân), $\widehat{ACF}=\widehat{EAD}$ (Bước 2), $CF=AB=AD$ (Bước 1 và tam giác $ABD$ vuông cân). Vậy $\triangle ACF=\triangle EAD$ (c.g.c).`,
        R`**Bước 4.** Suy ra $AF=ED$, mà $AF=2AM$, nên $DE=2AM$. Đồng thời $\widehat{CAF}=\widehat{AED}$ (góc tương ứng).`,
        R`**Bước 5.** Gọi $H$ là giao điểm của tia đối của tia $AM$ với $DE$. Ba góc $\widehat{HAE}$, $\widehat{EAC}=90^\circ$, $\widehat{CAF}$ ghép thành góc bẹt nên $\widehat{HAE}=90^\circ-\widehat{CAF}=90^\circ-\widehat{AED}$. Trong $\triangle AHE$: $\widehat{AHE}=180^\circ-\widehat{HAE}-\widehat{AEH}=180^\circ-(90^\circ-\widehat{AED})-\widehat{AED}=90^\circ$.`,
        R`**Kết luận.** $DE=2AM$ và $AM\perp DE$ tại $H$. **Nhận xét:** đường trung tuyến $AM$ của $\triangle ABC$ chính là đường cao của $\triangle ADE$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ có $AB<AC$, $M$ là trung điểm $BC$. Chứng minh $\widehat{BAM}>\widehat{MAC}$.`,
        goiY: R`Nhân đôi $AM$ thành $AD$. Có $CD=AB<AC$ nên trong $\triangle ACD$: $\widehat{CAD}<\widehat{CDA}=\widehat{BAM}$.` },
      { muc: "VDC", de: R`Với hình vẽ ở Ví dụ 2, cho $AM=3$ cm. a) Tính $DE$. b) Nếu thêm $\widehat{BAC}=90^\circ$, chứng minh $\widehat{DAE}=90^\circ$ và $DE=BC$.`,
        goiY: R`a) $DE=2AM=6$ cm. b) $\widehat{DAE}=180^\circ-\widehat{BAC}=90^\circ$. Tam giác $ABC$ vuông tại $A$ nên trung tuyến $AM=\tfrac{BC}{2}$ (đảo của Ví dụ 1), do đó $BC=2AM=DE$.` }
    ] },

  { ten: "Dựng tam giác đều phụ để tính góc, so sánh đoạn",
    pp: [
      R`Khi đề có góc $30^\circ$, $60^\circ$, $20^\circ$, $80^\circ$… hãy nghĩ tới **tam giác đều**: vẽ thêm một tam giác đều trên một cạnh có sẵn.`,
      R`Tìm hai tam giác bằng nhau chứa góc cần tính và một góc đã biết.`,
      R`Dùng tổng ba góc $180^\circ$ và tính chất tam giác cân để tính các góc còn lại.`
    ],
    luuY: [
      R`Phải nói rõ tam giác đều được dựng **ở phía nào** của cạnh (trong hay ngoài tam giác), vì hai cách dựng cho hình khác nhau.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$ có $\widehat B=30^\circ$. Chứng minh $AC=\dfrac{BC}{2}$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(3.46,0)--(0,2)--cycle; \draw[dashed] (0,0)--(0,-2)--(3.46,0);
\draw (0,0.25)--(0.25,0.25)--(0.25,0);
\node[left] at (0,0){$A$}; \node[right] at (3.46,0){$B$}; \node[above] at (0,2){$C$}; \node[below] at (0,-2){$D$};
\end{tikzpicture}`,
      chuThich: R`Lấy $D$ đối xứng với $C$ qua $A$ để có tam giác đều $BCD$.`,
      giai: [
        R`**Phân tích.** Ta muốn chứng minh $BC=2AC$. Nếu kéo dài $CA$ gấp đôi thành $CD$ thì $CD=2AC$; chỉ cần chứng minh $CD=BC$, tức $\triangle BCD$ đều.`,
        R`**Bước 1.** Trên tia đối của tia $AC$ lấy $D$ sao cho $AD=AC$. Xét $\triangle BAC$ và $\triangle BAD$: $AC=AD$, $\widehat{BAC}=\widehat{BAD}=90^\circ$, $AB$ chung. Vậy $\triangle BAC=\triangle BAD$ (c.g.c).`,
        R`**Bước 2.** Suy ra $BC=BD$ và $\widehat{ABD}=\widehat{ABC}=30^\circ$, nên $\widehat{CBD}=60^\circ$.`,
        R`**Bước 3.** Tam giác $BCD$ cân tại $B$ có một góc $60^\circ$ nên là tam giác đều. Do đó $CD=BC$.`,
        R`**Bước 4.** $CD=AC+AD=2AC$, nên $2AC=BC$.`,
        R`**Kết luận.** $AC=\dfrac{BC}{2}$. Ghi nhớ: trong tam giác vuông, cạnh đối diện góc $30^\circ$ bằng nửa cạnh huyền.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ cân tại $A$ có $\widehat A=20^\circ$. Trên cạnh $AB$ lấy điểm $D$ sao cho $AD=BC$. Tính $\widehat{ACD}$ và $\widehat{ADC}$.`,
      hinh: R`\begin{tikzpicture}[scale=0.9]
\draw (0,4.92)--(-0.87,0)--(0.87,0)--cycle; \draw (0.87,0)--(-0.3,3.21);
\draw[dashed] (-0.87,0)--(0,1.5)--(0.87,0); \draw[dashed] (0,4.92)--(0,1.5);
\node[above] at (0,4.92){$A$}; \node[below left] at (-0.87,0){$B$}; \node[below right] at (0.87,0){$C$}; \node[left] at (-0.3,3.21){$D$}; \node[right] at (0.05,1.45){$M$};
\end{tikzpicture}`,
      chuThich: R`Dựng tam giác đều $BCM$ với $M$ nằm trong tam giác $ABC$.`,
      giai: [
        R`**Phân tích.** $\widehat B=\widehat C=80^\circ$ và $80^\circ-60^\circ=20^\circ=\widehat A$. Nếu dựng tam giác đều trên $BC$ thì có một góc $20^\circ$ ở $C$ và một đoạn bằng $BC=AD$: đủ để tạo tam giác bằng tam giác $CAD$.`,
        R`**Bước 1.** $\widehat B=\widehat C=\dfrac{180^\circ-20^\circ}{2}=80^\circ$. Dựng tam giác đều $BCM$ với $M$ nằm cùng phía với $A$ đối với $BC$ ($M$ nằm trong tam giác vì $60^\circ<80^\circ$).`,
        R`**Bước 2.** $\triangle AMB=\triangle AMC$ (c.c.c: $AB=AC$, $MB=MC$, $AM$ chung), nên $\widehat{BAM}=\widehat{CAM}=\dfrac{20^\circ}{2}=10^\circ$.`,
        R`**Bước 3.** $\widehat{ACM}=\widehat{ACB}-\widehat{MCB}=80^\circ-60^\circ=20^\circ$. Xét $\triangle CAD$ và $\triangle ACM$: $CA=AC$ chung, $\widehat{CAD}=\widehat{ACM}=20^\circ$, $AD=BC=CM$. Vậy $\triangle CAD=\triangle ACM$ (c.g.c).`,
        R`**Bước 4.** Suy ra $\widehat{ACD}=\widehat{CAM}=10^\circ$. Trong $\triangle ADC$: $\widehat{ADC}=180^\circ-20^\circ-10^\circ=150^\circ$.`,
        R`**Kết luận.** $\widehat{ACD}=10^\circ$, $\widehat{ADC}=150^\circ$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$ có $BC=2AC$. Chứng minh $\widehat B=30^\circ$.`,
        goiY: R`Lấy $D$ trên tia đối của tia $AC$ với $AD=AC$. Khi đó $BD=BC$ và $CD=2AC=BC$, nên $\triangle BCD$ đều, $\widehat{CBD}=60^\circ$, $\widehat{ABC}=30^\circ$.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ vuông cân tại $A$. Dựng tam giác đều $MBC$ với $M$ và $A$ cùng phía đối với $BC$. Tính $\widehat{AMB}$ và $\widehat{ABM}$.`,
        goiY: R`$\triangle AMB=\triangle AMC$ (c.c.c) nên $MA$ là phân giác của $\widehat{BMC}$: $\widehat{AMB}=30^\circ$. $A$ nằm trong tam giác $MBC$ (đường cao của tam giác đều dài hơn của tam giác vuông cân) nên $\widehat{ABM}=60^\circ-45^\circ=15^\circ$.` }
    ] }
  ] },

/* ================= CĐ 2 ================= */
{ ten: "Chứng minh thẳng hàng, vuông góc và cộng đoạn thẳng",
  mota: "Các bài chứng minh tổng hợp thường gặp ở câu cuối của đề kiểm tra.",
  kt: [
    R`Ba điểm $A$, $B$, $C$ thẳng hàng khi $\widehat{ABC}=180^\circ$, hoặc khi $BA$ và $BC$ cùng song song (hoặc cùng vuông góc) với một đường thẳng (tiên đề Euclid).`,
    R`Điểm nằm trên đường trung trực của đoạn thẳng thì cách đều hai đầu mút; ngược lại, điểm cách đều hai đầu mút thì nằm trên đường trung trực.`,
    R`Trong tam giác cân, đường trung tuyến, đường cao, đường phân giác xuất phát từ đỉnh và đường trung trực của đáy trùng nhau.`,
    R`Muốn chứng minh $a+b=c$: chia đoạn $c$ thành hai phần rồi chứng minh từng phần bằng $a$ và $b$.`
  ],
  dang: [
  { ten: "Chứng minh ba điểm thẳng hàng",
    pp: [
      R`**Cách 1:** chứng minh góc tạo bởi ba điểm bằng $180^\circ$ (cộng các góc kề nhau).`,
      R`**Cách 2:** chứng minh hai đường thẳng $AB$, $AC$ cùng song song với một đường thẳng $d$, suy ra trùng nhau.`,
      R`**Cách 3:** chứng minh ba điểm cùng nằm trên một đường đặc biệt (trung trực, phân giác).`
    ],
    luuY: [
      R`Không được dùng hình vẽ "trông thẳng hàng" để kết luận. Phải có lí do (góc bẹt, tiên đề Euclid, …).`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$. Gọi $M$, $N$ lần lượt là trung điểm của $AC$, $AB$. Trên tia đối của tia $MB$ lấy $D$ sao cho $MD=MB$; trên tia đối của tia $NC$ lấy $E$ sao cho $NE=NC$. Chứng minh $A$ là trung điểm của $DE$.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (1,3)--(-1.5,0)--(3,0)--cycle; \draw (-1.5,0)--(5.5,3); \draw (3,0)--(-3.5,3); \draw[dashed] (-3.5,3)--(5.5,3);
\node[above] at (1,3.1){$A$}; \node[below left] at (-1.5,0){$B$}; \node[below right] at (3,0){$C$};
\node[right] at (2,1.5){$M$}; \node[left] at (-0.25,1.5){$N$}; \node[above] at (5.5,3){$D$}; \node[above] at (-3.5,3){$E$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Để chứng minh $A$ là trung điểm của $DE$, ta cần hai điều: $D$, $A$, $E$ thẳng hàng và $AD=AE$. Ta sẽ chứng minh $AD$ và $AE$ cùng song song và cùng bằng $BC$.`,
        R`**Bước 1.** $\triangle AMD=\triangle CMB$ (c.g.c: $MA=MC$, $\widehat{AMD}=\widehat{CMB}$ đối đỉnh, $MD=MB$). Suy ra $AD=BC$ và $\widehat{MAD}=\widehat{MCB}$ (so le trong), nên $AD\parallel BC$.`,
        R`**Bước 2.** Tương tự, $\triangle ANE=\triangle BNC$ (c.g.c) nên $AE=BC$ và $AE\parallel BC$.`,
        R`**Bước 3.** Từ Bước 1: $\widehat{CAD}=\widehat{ACB}$; từ Bước 2: $\widehat{BAE}=\widehat{ABC}$ (so le trong). Ba góc $\widehat{EAB}$, $\widehat{BAC}$, $\widehat{CAD}$ kề nhau nên $\widehat{EAD}=\widehat{ABC}+\widehat{BAC}+\widehat{ACB}=180^\circ$. Vậy $D$, $A$, $E$ thẳng hàng và $A$ nằm giữa $D$, $E$.`,
        R`**Bước 4.** $AD=AE=BC$.`,
        R`**Kết luận.** $D$, $A$, $E$ thẳng hàng và $AD=AE$, nên $A$ là trung điểm của $DE$, đồng thời $DE=2BC$.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ cân tại $A$. Gọi $O$ là giao điểm của đường trung trực các cạnh $AB$, $AC$; $I$ là giao điểm các tia phân giác của góc $B$ và góc $C$; $M$ là trung điểm $BC$. Chứng minh bốn điểm $A$, $O$, $I$, $M$ thẳng hàng.`,
      giai: [
        R`**Phân tích.** Bốn điểm thẳng hàng khi chúng cùng nằm trên **một** đường thẳng. Đường thẳng phù hợp là đường trung trực $d$ của $BC$: ta kiểm tra từng điểm có cách đều $B$, $C$ hoặc nằm trên $d$ không.`,
        R`**Bước 1.** $M$ là trung điểm $BC$ nên $M\in d$. $AB=AC$ nên $A\in d$. Vậy $d$ là đường thẳng $AM$.`,
        R`**Bước 2.** $O$ nằm trên trung trực của $AB$ nên $OA=OB$; nằm trên trung trực của $AC$ nên $OA=OC$. Suy ra $OB=OC$, tức $O\in d$.`,
        R`**Bước 3.** $\widehat{ABC}=\widehat{ACB}$ (tam giác cân) nên $\widehat{IBC}=\tfrac12\widehat{ABC}=\tfrac12\widehat{ACB}=\widehat{ICB}$. Tam giác $IBC$ cân tại $I$, nên $IB=IC$, tức $I\in d$.`,
        R`**Kết luận.** $A$, $O$, $I$, $M$ cùng nằm trên đường trung trực của $BC$ nên thẳng hàng.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$, $M$ là trung điểm $BC$. Trên tia đối của tia $MA$ lấy $D$ với $MD=MA$. Gọi $E$ là trung điểm $AB$, $F$ là trung điểm $CD$. Chứng minh $E$, $M$, $F$ thẳng hàng.`,
        goiY: R`$\triangle MAB=\triangle MDC$ nên $\widehat{MAE}=\widehat{MDF}$, $AE=DF$. Suy ra $\triangle MAE=\triangle MDF$ (c.g.c), $\widehat{AME}=\widehat{DMF}$; cộng với $\widehat{EMD}$ được $\widehat{EMF}=\widehat{AMD}=180^\circ$.` },
      { muc: "VD", de: R`Cho góc $xOy$, tia phân giác $Ot$. Lấy $A\in Ox$, $B\in Oy$ với $OA=OB$, và $C$ nằm trên $Ot$. Gọi $H$ là trung điểm $AB$. Chứng minh $O$, $H$, $C$ thẳng hàng.`,
        goiY: R`$OA=OB$ và $CA=CB$ (vì $\triangle OAC=\triangle OBC$, c.g.c), $HA=HB$: ba điểm $O$, $C$, $H$ cùng nằm trên trung trực của $AB$.` }
    ] },

  { ten: "Chứng minh vuông góc và tổng hai đoạn thẳng",
    pp: [
      R`Vuông góc: chứng minh hai góc kề bù bằng nhau, hoặc chứng minh đường thẳng là trung trực, hoặc là đường cao của tam giác cân.`,
      R`Tổng hai đoạn $a+b=c$: kẻ thêm điểm chia $c$ thành hai đoạn, rồi tìm hai cặp tam giác (thường là tam giác vuông) bằng nhau.`
    ],
    luuY: [
      R`Khi dùng trường hợp cạnh huyền – góc nhọn, phải chỉ rõ góc vuông và cạnh huyền của **cả hai** tam giác.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$. Tia phân giác của góc $B$ cắt $AC$ tại $D$. Kẻ $DE\perp BC$ tại $E$. Chứng minh $BD$ là đường trung trực của $AE$ và $AD<DC$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(4,0)--(0,3)--cycle; \draw (4,0)--(0,1.33); \draw (0,1.33)--(0.8,2.4); \draw[dashed] (0,0)--(0.8,2.4);
\node[below left] at (0,0){$A$}; \node[below right] at (4,0){$B$}; \node[above left] at (0,3){$C$}; \node[left] at (0,1.33){$D$}; \node[above right] at (0.8,2.4){$E$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Để $BD$ là trung trực của $AE$, chỉ cần $B$ và $D$ cùng cách đều $A$ và $E$.`,
        R`**Bước 1.** Xét hai tam giác vuông $BAD$ (vuông tại $A$) và $BED$ (vuông tại $E$): cạnh huyền $BD$ chung, $\widehat{ABD}=\widehat{EBD}$. Vậy $\triangle BAD=\triangle BED$ (cạnh huyền – góc nhọn).`,
        R`**Bước 2.** Suy ra $BA=BE$ và $DA=DE$. Hai điểm $B$, $D$ cùng cách đều $A$ và $E$ nên $BD$ là đường trung trực của $AE$.`,
        R`**Bước 3.** Trong tam giác $DEC$ vuông tại $E$, cạnh huyền $DC$ lớn nhất nên $DE<DC$. Mà $DE=DA$, nên $AD<DC$.`,
        R`**Kết luận.** $BD$ là đường trung trực của $AE$ và $AD<DC$.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ cân tại $A$, đường cao $BH$ ($H\in AC$). Lấy điểm $M$ bất kì trên cạnh $BC$, kẻ $MD\perp AB$ tại $D$, $ME\perp AC$ tại $E$. Chứng minh $MD+ME=BH$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (2,4)--(0,0)--(4,0)--cycle; \draw (0,0)--(3.2,1.6); \draw (1.5,0)--(0.3,0.6); \draw (1.5,0)--(3.5,1);
\draw[dashed] (1.5,0)--(1.2,0.6);
\node[above] at (2,4){$A$}; \node[below left] at (0,0){$B$}; \node[below right] at (4,0){$C$}; \node[right] at (3.25,1.65){$H$};
\node[below] at (1.5,0){$M$}; \node[left] at (0.3,0.6){$D$}; \node[right] at (3.55,0.95){$E$}; \node[above] at (1.15,0.65){$F$};
\end{tikzpicture}`,
      chuThich: R`Kẻ $MF\perp BH$ tại $F$ để chia $BH$ thành $BF+FH$.`,
      giai: [
        R`**Phân tích.** $MD$ và $ME$ nằm ở hai chỗ khác nhau, còn $BH$ là một đoạn. Ta chia $BH$ thành hai phần bằng cách kẻ $MF\perp BH$, rồi chứng minh $MD=BF$ và $ME=FH$.`,
        R`**Bước 1.** Kẻ $MF\perp BH$ tại $F$. Vì $MF\perp BH$ và $AC\perp BH$ nên $MF\parallel AC$. Vì $ME\perp AC$ và $FH\perp AC$ nên $ME\parallel FH$.`,
        R`**Bước 2.** Xét hai tam giác vuông $MEH$ (vuông tại $E$) và $HFM$ (vuông tại $F$): cạnh huyền $MH$ chung, $\widehat{EHM}=\widehat{FMH}$ (so le trong, $MF\parallel EH$). Vậy $\triangle MEH=\triangle HFM$ (cạnh huyền – góc nhọn), suy ra $ME=HF$.`,
        R`**Bước 3.** $MF\parallel AC$ nên $\widehat{FMB}=\widehat{ACB}$ (đồng vị). Tam giác $ABC$ cân nên $\widehat{ACB}=\widehat{ABC}=\widehat{DBM}$. Vậy $\widehat{FMB}=\widehat{DBM}$.`,
        R`**Bước 4.** Xét hai tam giác vuông $BDM$ (vuông tại $D$) và $MFB$ (vuông tại $F$): cạnh huyền $BM$ chung, $\widehat{DBM}=\widehat{FMB}$. Vậy $\triangle BDM=\triangle MFB$, suy ra $MD=BF$.`,
        R`**Bước 5.** $F$ nằm giữa $B$ và $H$ nên $BH=BF+FH=MD+ME$.`,
        R`**Kết luận.** $MD+ME=BH$. **Nhận xét:** tổng khoảng cách từ một điểm trên đáy tới hai cạnh bên của tam giác cân không đổi, luôn bằng đường cao kẻ từ đỉnh của đáy.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ cân tại $A$, $M$ là trung điểm $BC$. Kẻ $MH\perp AB$, $MK\perp AC$. Chứng minh $AM\perp HK$.`,
        goiY: R`$\triangle AMH=\triangle AMK$ (cạnh huyền – góc nhọn) nên $AH=AK$, $MH=MK$: $AM$ là trung trực của $HK$.` },
      { muc: "VDC", de: R`Cho tam giác đều $ABC$ và điểm $M$ nằm trong tam giác. Gọi $MD$, $ME$, $MF$ là khoảng cách từ $M$ tới $BC$, $CA$, $AB$. Chứng minh $MD+ME+MF$ bằng đường cao của tam giác đều.`,
        goiY: R`Qua $M$ kẻ đường thẳng song song với $BC$ cắt $AB$, $AC$ tại $P$, $Q$: $\triangle APQ$ đều, áp dụng Ví dụ 2 cho $\triangle APQ$ được $ME+MF$ bằng đường cao của $\triangle APQ$; cộng thêm $MD$ (khoảng cách giữa $PQ$ và $BC$).` }
    ] }
  ] },

/* ================= CĐ 3 ================= */
{ ten: "Bất đẳng thức hình học và đường đi ngắn nhất",
  mota: "Dùng bất đẳng thức tam giác, quan hệ góc – cạnh, đường vuông góc – đường xiên.",
  kt: [
    R`Bất đẳng thức tam giác: $|b-c|<a<b+c$. Với ba điểm bất kì $A$, $B$, $M$: $MA+MB\ge AB$, dấu bằng khi $M$ nằm trên đoạn $AB$.`,
    R`Trong một tam giác, góc đối diện với cạnh lớn hơn thì lớn hơn và ngược lại.`,
    R`Góc ngoài của tam giác bằng tổng hai góc trong không kề với nó, nên lớn hơn mỗi góc đó.`,
    R`Đường vuông góc ngắn hơn mọi đường xiên; đường xiên nào có hình chiếu lớn hơn thì lớn hơn.`
  ],
  dang: [
  { ten: "Chứng minh bất đẳng thức về đoạn thẳng, về góc",
    pp: [
      R`Đưa các đoạn cần so sánh về **cùng một tam giác** (thường bằng nhân đôi trung tuyến hoặc kéo dài một cạnh).`,
      R`Áp dụng bất đẳng thức tam giác cho từng tam giác rồi **cộng** các bất đẳng thức cùng chiều.`,
      R`So sánh góc bằng góc ngoài, hoặc so sánh hai cạnh đối diện.`
    ],
    luuY: [
      R`Chỉ được cộng các bất đẳng thức **cùng chiều**; không được trừ vế theo vế.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$, $AM$ là đường trung tuyến. Chứng minh $\dfrac{AB+AC-BC}{2}<AM<\dfrac{AB+AC}{2}$.`,
      giai: [
        R`**Phân tích.** Vế phải cần một tam giác có ba cạnh là $2AM$, $AB$, $AC$: nhân đôi trung tuyến. Vế trái dùng hai tam giác $ABM$, $ACM$ có sẵn.`,
        R`**Bước 1 (vế phải).** Trên tia đối của tia $MA$ lấy $D$ với $MD=MA$. $\triangle MAB=\triangle MDC$ (c.g.c) nên $CD=AB$. Trong $\triangle ACD$: $AD<AC+CD$, tức $2AM<AC+AB$, suy ra $AM<\dfrac{AB+AC}{2}$.`,
        R`**Bước 2 (vế trái).** Trong $\triangle ABM$: $AB<AM+BM$. Trong $\triangle ACM$: $AC<AM+CM$.`,
        R`**Bước 3.** Cộng hai bất đẳng thức cùng chiều: $AB+AC<2AM+BM+CM=2AM+BC$, suy ra $AM>\dfrac{AB+AC-BC}{2}$.`,
        R`**Kết luận.** $\dfrac{AB+AC-BC}{2}<AM<\dfrac{AB+AC}{2}$. Ví dụ với $AB=5$, $AC=7$, $BC=8$ (cm) thì $2<AM<6$.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ và điểm $M$ nằm trong tam giác. Chứng minh: a) $MB+MC<AB+AC$; b) $\widehat{BMC}>\widehat{BAC}$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.5,3.5)--(0,0)--(4.5,0)--cycle; \draw (0,0)--(2.5,1.3)--(4.5,0); \draw[dashed] (2.5,1.3)--(3.11,1.62);
\node[above] at (1.5,3.5){$A$}; \node[below left] at (0,0){$B$}; \node[below right] at (4.5,0){$C$}; \node[below] at (2.4,1.25){$M$}; \node[right] at (3.15,1.7){$I$};
\end{tikzpicture}`,
      chuThich: R`Kéo dài $BM$ cắt $AC$ tại $I$.`,
      giai: [
        R`**Phân tích.** $M$ nằm trong tam giác, chưa có tam giác nào chứa cả $MB$, $MC$ và $AB$, $AC$. Kéo dài $BM$ đến $I$ trên $AC$ để có hai tam giác trung gian $MIC$ và $ABI$.`,
        R`**Bước 1.** Tia $BM$ cắt cạnh $AC$ tại $I$. Trong $\triangle MIC$: $MC<MI+IC$. Cộng $MB$ vào hai vế: $MB+MC<MB+MI+IC=BI+IC$.`,
        R`**Bước 2.** Trong $\triangle ABI$: $BI<AB+AI$. Cộng $IC$: $BI+IC<AB+AI+IC=AB+AC$.`,
        R`**Bước 3.** Từ Bước 1 và Bước 2: $MB+MC<AB+AC$ (câu a).`,
        R`**Bước 4 (câu b).** $\widehat{BMC}$ là góc ngoài tại $M$ của $\triangle MIC$ nên $\widehat{BMC}>\widehat{MIC}=\widehat{BIC}$. $\widehat{BIC}$ là góc ngoài tại $I$ của $\triangle ABI$ nên $\widehat{BIC}>\widehat{BAI}=\widehat{BAC}$.`,
        R`**Kết luận.** a) $MB+MC<AB+AC$; b) $\widehat{BMC}>\widehat{BAC}$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ có ba trung tuyến $AM$, $BN$, $CP$. Chứng minh $AM+BN+CP<AB+BC+CA$.`,
        goiY: R`Áp dụng Ví dụ 1 cho từng trung tuyến: $AM<\tfrac{AB+AC}{2}$, $BN<\tfrac{BA+BC}{2}$, $CP<\tfrac{CA+CB}{2}$, rồi cộng lại.` },
      { muc: "VDC", de: R`Cho điểm $M$ nằm trong tam giác $ABC$, chu vi $p$. Chứng minh $\dfrac p2<MA+MB+MC<p$.`,
        goiY: R`Vế phải: cộng ba bất đẳng thức kiểu Ví dụ 2. Vế trái: $MA+MB>AB$, $MB+MC>BC$, $MC+MA>CA$, cộng lại rồi chia $2$.` }
    ] },

  { ten: "Tìm vị trí để tổng độ dài nhỏ nhất",
    pp: [
      R`Bài "tìm $M$ trên đường thẳng $d$ để $MA+MB$ nhỏ nhất" với $A$, $B$ **cùng phía** $d$: lấy $A'$ sao cho $d$ là trung trực của $AA'$ (đối xứng qua $d$).`,
      R`Khi đó $MA=MA'$, nên $MA+MB=MA'+MB\ge A'B$ (không đổi). Dấu bằng khi $M$ là giao điểm của đoạn $A'B$ với $d$.`,
      R`Bài có hai đường thẳng: lấy đối xứng hai lần.`
    ],
    luuY: [
      R`Nếu $A$, $B$ ở **khác phía** $d$ thì không cần lấy đối xứng: $M$ là giao điểm của đoạn $AB$ với $d$.`
    ],
    vd: [
    { muc: "VD", de: R`Hai thôn $A$, $B$ nằm cùng phía đối với một con sông thẳng $d$. Cần đặt trạm bơm $M$ bên bờ sông sao cho tổng đường ống $MA+MB$ ngắn nhất. Hãy nêu cách xác định $M$ và giải thích.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw[thick] (-1,0)--(6,0) node[right]{$d$}; \draw (1,2)--(1,-2); \draw[dashed] (1,-2)--(5,3); \draw (1,2)--(2.6,0)--(5,3);
\draw[dashed] (1,2)--(3.8,0)--(5,3);
\node[left] at (1,2){$A$}; \node[left] at (1,-2){$A'$}; \node[right] at (5,3){$B$}; \node[below right] at (2.6,0){$M$}; \node[below right] at (3.8,0){$N$};
\end{tikzpicture}`,
      chuThich: R`$N$ là một vị trí bất kì khác $M$ trên $d$.`,
      giai: [
        R`**Phân tích.** Hai đoạn $MA$, $MB$ "gãy khúc" tại $M$. Nếu thay $MA$ bằng một đoạn bằng nó nằm ở bên kia sông thì đường gãy $A'MB$ ngắn nhất khi thẳng.`,
        R`**Bước 1.** Kẻ $AH\perp d$ tại $H$, trên tia đối của tia $HA$ lấy $A'$ với $HA'=HA$. Khi đó $d$ là đường trung trực của $AA'$.`,
        R`**Bước 2.** Với mọi điểm $N\in d$: $NA=NA'$ (tính chất trung trực). Do đó $NA+NB=NA'+NB$.`,
        R`**Bước 3.** Vì $A'$ và $B$ ở khác phía $d$, đoạn $A'B$ cắt $d$ tại $M$. Với mọi $N\in d$: $NA'+NB\ge A'B=MA'+MB=MA+MB$, dấu bằng khi $N$ nằm trên đoạn $A'B$, tức $N\equiv M$.`,
        R`**Kết luận.** Lấy $A'$ đối xứng với $A$ qua $d$; trạm bơm đặt tại giao điểm $M$ của $A'B$ và $d$. Khi đó tổng đường ống bằng $A'B$, ngắn nhất.`
      ] },
    { muc: "VDC", de: R`Cho góc $xOy$ nhọn và điểm $A$ nằm trong góc. Tìm điểm $B$ trên tia $Ox$ và điểm $C$ trên tia $Oy$ sao cho chu vi tam giác $ABC$ nhỏ nhất.`,
      giai: [
        R`**Phân tích.** Chu vi $AB+BC+CA$ là một đường gãy ba khúc. Lấy đối xứng $A$ qua cả hai cạnh của góc để "duỗi thẳng" đường gãy này.`,
        R`**Bước 1.** Lấy $A_1$ sao cho $Ox$ là trung trực của $AA_1$, và $A_2$ sao cho $Oy$ là trung trực của $AA_2$. Với $B\in Ox$, $C\in Oy$: $BA=BA_1$, $CA=CA_2$.`,
        R`**Bước 2.** Chu vi $\triangle ABC$: $AB+BC+CA=A_1B+BC+CA_2\ge A_1A_2$ (đường gãy không ngắn hơn đoạn thẳng nối hai đầu). $A_1A_2$ không phụ thuộc $B$, $C$.`,
        R`**Bước 3.** $OA_1=OA=OA_2$ và $\widehat{A_1OA_2}=2\widehat{xOy}<180^\circ$, nên đoạn $A_1A_2$ cắt hai tia $Ox$, $Oy$ lần lượt tại $B_0$, $C_0$. Khi $B\equiv B_0$, $C\equiv C_0$ thì bốn điểm $A_1$, $B$, $C$, $A_2$ thẳng hàng, dấu bằng xảy ra.`,
        R`**Kết luận.** $B$, $C$ là giao điểm của đoạn $A_1A_2$ với $Ox$, $Oy$; chu vi nhỏ nhất bằng $A_1A_2$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ nhọn, $D$ nằm trên cạnh $BC$. Chứng minh $AD$ ngắn nhất khi $D$ là chân đường cao kẻ từ $A$.`,
        goiY: R`Đường vuông góc ngắn hơn mọi đường xiên: $AH\le AD$, dấu bằng khi $D\equiv H$.` },
      { muc: "VDC", de: R`Cho hai điểm $A$, $B$ nằm cùng phía đường thẳng $d$, $AB$ không song song với $d$. Tìm $M\in d$ sao cho $|MA-MB|$ lớn nhất.`,
        goiY: R`$|MA-MB|\le AB$ (bất đẳng thức tam giác), dấu bằng khi $M$, $A$, $B$ thẳng hàng: $M$ là giao điểm của đường thẳng $AB$ với $d$.` }
    ] }
  ] },

/* ================= CĐ 4 ================= */
{ ten: "Tính góc nhờ tam giác cân và các đường đồng quy",
  mota: "Đặt ẩn cho một góc, dùng tam giác cân và góc ngoài để lập phương trình; dùng trọng tâm, giao điểm ba phân giác.",
  kt: [
    R`Tam giác cân có hai góc đáy bằng nhau; ngược lại, tam giác có hai góc bằng nhau là tam giác cân.`,
    R`Trọng tâm $G$ trên trung tuyến $AM$: $AG=\tfrac23AM$, $GM=\tfrac13AM$.`,
    R`Giao điểm $I$ của ba đường phân giác cách đều ba cạnh và $\widehat{BIC}=90^\circ+\dfrac{\widehat A}{2}$.`,
    R`Giao điểm $O$ của ba đường trung trực cách đều ba đỉnh; trực tâm $H$ là giao điểm ba đường cao.`
  ],
  dang: [
  { ten: "Đặt ẩn cho góc, dùng tam giác cân và góc ngoài",
    pp: [
      R`Gọi số đo góc nhỏ nhất là $x$. Đi lần lượt qua từng tam giác cân trên hình để biểu diễn các góc khác theo $x$ (góc ngoài bằng tổng hai góc trong không kề).`,
      R`Dùng tổng ba góc của tam giác lớn để lập phương trình bậc nhất ẩn $x$.`,
      R`Muốn chứng minh đẳng thức đoạn thẳng, có thể "dựng" một tam giác cân bằng cách lấy điểm đối xứng.`
    ],
    luuY: [
      R`Đọc kĩ đỉnh của tam giác cân: $AD=BD$ là tam giác cân tại $D$, hai góc bằng nhau là $\widehat{DAB}$ và $\widehat{DBA}$.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ cân tại $A$. Trên cạnh $AC$ lấy điểm $D$ sao cho $AD=BD=BC$. Tính các góc của tam giác $ABC$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,4.62)--(-1.5,0)--(1.5,0)--cycle; \draw (-1.5,0)--(0.93,1.76);
\node[above] at (0,4.62){$A$}; \node[below left] at (-1.5,0){$B$}; \node[below right] at (1.5,0){$C$}; \node[right] at (0.93,1.76){$D$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Có hai tam giác cân "nối tiếp": $DAB$ (cân tại $D$) và $BDC$ (cân tại $B$). Đặt $\widehat A=x$ rồi đi qua từng tam giác.`,
        R`**Bước 1.** Đặt $\widehat A=x$. Tam giác $DAB$ có $DA=DB$ nên cân tại $D$: $\widehat{DBA}=\widehat{DAB}=x$.`,
        R`**Bước 2.** $\widehat{BDC}$ là góc ngoài tại $D$ của $\triangle ABD$: $\widehat{BDC}=\widehat{DAB}+\widehat{DBA}=2x$.`,
        R`**Bước 3.** Tam giác $BDC$ có $BD=BC$ nên cân tại $B$: $\widehat{BCD}=\widehat{BDC}=2x$. Vậy $\widehat C=2x$, và $\widehat{ABC}=\widehat C=2x$ (tam giác $ABC$ cân tại $A$).`,
        R`**Bước 4.** Tổng ba góc của $\triangle ABC$: $x+2x+2x=180^\circ$, nên $x=36^\circ$.`,
        R`**Kết luận.** $\widehat A=36^\circ$, $\widehat B=\widehat C=72^\circ$. **Thử lại:** $\widehat{DBC}=72^\circ-36^\circ=36^\circ$, $\triangle BDC$ có các góc $36^\circ$, $72^\circ$, $72^\circ$, hợp lí.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ có $\widehat B=2\widehat C$ và $\widehat B<90^\circ$. Kẻ đường cao $AH$. Chứng minh $AB+BH=HC$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(5,0)--(1,2.3)--cycle; \draw[dashed] (1,2.3)--(1,0); \draw (1,2.3)--(2,0);
\node[above] at (1,2.3){$A$}; \node[below left] at (0,0){$B$}; \node[below right] at (5,0){$C$}; \node[below] at (1,0){$H$}; \node[below] at (2,0){$D$};
\end{tikzpicture}`,
      chuThich: R`Lấy $D$ trên $HC$ với $HD=HB$.`,
      giai: [
        R`**Phân tích.** $HC$ dài hơn $HB$. Cắt trên $HC$ một đoạn $HD=HB$, phần còn lại $DC$ cần bằng $AB$. Ta chứng minh $DA=DC$ và $DA=AB$.`,
        R`**Bước 1.** $\widehat B$, $\widehat C$ đều nhọn nên $H$ nằm giữa $B$ và $C$. Vì $\widehat B>\widehat C$ nên $AC>AB$ (cạnh đối diện góc lớn hơn). Hai đường xiên $AB<AC$ nên hình chiếu $HB<HC$. Lấy $D$ trên đoạn $HC$ với $HD=HB$.`,
        R`**Bước 2.** $AH$ vuông góc với $BD$ tại trung điểm $H$, nên $AH$ là trung trực của $BD$: $AD=AB$ và $\widehat{ADB}=\widehat{ABD}=2\widehat C$.`,
        R`**Bước 3.** $\widehat{ADB}$ là góc ngoài tại $D$ của $\triangle ADC$: $\widehat{ADB}=\widehat{DAC}+\widehat C$. Suy ra $\widehat{DAC}=2\widehat C-\widehat C=\widehat C$, nên $\triangle DAC$ cân tại $D$: $DC=DA=AB$.`,
        R`**Bước 4.** $HC=HD+DC=HB+AB$.`,
        R`**Kết luận.** $AB+BH=HC$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ cân tại $A$ có $\widehat A=36^\circ$, tia phân giác góc $B$ cắt $AC$ tại $D$. Chứng minh $AD=BD=BC$.`,
        goiY: R`$\widehat B=\widehat C=72^\circ$, $\widehat{ABD}=\widehat{DBC}=36^\circ$: $\triangle DAB$ cân tại $D$; $\widehat{BDC}=72^\circ=\widehat C$ nên $\triangle BDC$ cân tại $B$.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ có $\widehat A=2\widehat B$, $BC=a$, $AC=b$, $AB=c$. Trên tia đối của tia $AC$ lấy $D$ với $AD=AB$. Chứng minh $\widehat{ADB}=\widehat{ABC}$ và $\widehat{DBC}=\widehat{BAC}$.`,
        goiY: R`$\triangle ABD$ cân tại $A$ nên góc ngoài $\widehat{BAC}=2\widehat{ADB}$; mà $\widehat{BAC}=2\widehat{ABC}$ nên $\widehat{ADB}=\widehat{ABD}=\widehat{ABC}$. Suy ra $\widehat{DBC}=\widehat{DBA}+\widehat{ABC}=2\widehat{ABC}=\widehat{BAC}$.` }
    ] },

  { ten: "Vận dụng trọng tâm và giao điểm ba đường phân giác",
    pp: [
      R`Có hai trung tuyến bằng nhau: dùng trọng tâm để chuyển sang các đoạn $\tfrac23$, $\tfrac13$ bằng nhau rồi tìm tam giác bằng nhau.`,
      R`Có giao điểm hai phân giác: điểm đó nằm trên phân giác thứ ba và cách đều ba cạnh; tính góc bằng $\widehat{BIC}=90^\circ+\tfrac{\widehat A}{2}$.`
    ],
    luuY: [
      R`$AG=\tfrac23AM$ chứ không phải $\tfrac12AM$. Trọng tâm chia trung tuyến theo tỉ số $2:1$ tính từ đỉnh.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$, các tia phân giác của góc $B$ và góc $C$ cắt nhau tại $I$. a) Chứng minh $\widehat{BIC}=90^\circ+\dfrac{\widehat A}{2}$. b) Biết $\widehat{BIC}=125^\circ$, tính $\widehat A$. c) Qua $I$ kẻ đường thẳng song song với $BC$ cắt $AB$, $AC$ tại $M$, $N$. Chứng minh $MN=BM+CN$.`,
      giai: [
        R`**Phân tích.** Câu a tính trong $\triangle IBC$. Câu c: $MN=MI+IN$, cần $MI=MB$ và $NI=NC$, tức hai tam giác cân.`,
        R`**Bước 1 (a).** $\widehat{IBC}+\widehat{ICB}=\tfrac12(\widehat B+\widehat C)=\tfrac12(180^\circ-\widehat A)=90^\circ-\tfrac{\widehat A}{2}$. Do đó $\widehat{BIC}=180^\circ-\left(90^\circ-\tfrac{\widehat A}{2}\right)=90^\circ+\tfrac{\widehat A}{2}$.`,
        R`**Bước 2 (b).** $90^\circ+\tfrac{\widehat A}{2}=125^\circ$ nên $\tfrac{\widehat A}{2}=35^\circ$, $\widehat A=70^\circ$.`,
        R`**Bước 3 (c).** $MN\parallel BC$ nên $\widehat{MIB}=\widehat{IBC}$ (so le trong). Mà $\widehat{IBC}=\widehat{IBM}$ (phân giác), nên $\widehat{MIB}=\widehat{MBI}$, tam giác $MBI$ cân tại $M$: $MI=MB$.`,
        R`**Bước 4.** Tương tự, $\triangle NCI$ cân tại $N$: $NI=NC$. Vậy $MN=MI+IN=BM+CN$.`,
        R`**Kết luận.** a) đúng; b) $\widehat A=70^\circ$; c) $MN=BM+CN$. **Hệ quả:** chu vi $\triangle AMN$ bằng $AB+AC$.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ có hai đường trung tuyến $BM$ và $CN$ bằng nhau. Chứng minh tam giác $ABC$ cân tại $A$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (2,4)--(0,0)--(4,0)--cycle; \draw (0,0)--(3,2); \draw (4,0)--(1,2);
\fill (2,1.33) circle (2pt);
\node[above] at (2,4){$A$}; \node[below left] at (0,0){$B$}; \node[below right] at (4,0){$C$}; \node[right] at (3,2){$M$}; \node[left] at (1,2){$N$}; \node[below] at (2,1.25){$G$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Muốn $AB=AC$, tức $2NB=2MC$, ta cần $NB=MC$. Hai đoạn này nằm trong $\triangle GNB$ và $\triangle GMC$, với $G$ là trọng tâm.`,
        R`**Bước 1.** Gọi $G$ là giao điểm của $BM$ và $CN$, $G$ là trọng tâm. Ta có $GB=\tfrac23BM$, $GC=\tfrac23CN$, $GM=\tfrac13BM$, $GN=\tfrac13CN$.`,
        R`**Bước 2.** Vì $BM=CN$ nên $GB=GC$ và $GN=GM$.`,
        R`**Bước 3.** Xét $\triangle GNB$ và $\triangle GMC$: $GN=GM$, $\widehat{NGB}=\widehat{MGC}$ (đối đỉnh), $GB=GC$. Vậy $\triangle GNB=\triangle GMC$ (c.g.c), suy ra $NB=MC$.`,
        R`**Bước 4.** $AB=2NB=2MC=AC$.`,
        R`**Kết luận.** Tam giác $ABC$ cân tại $A$. **Nhận xét:** điều ngược lại cũng đúng: tam giác cân thì hai trung tuyến ứng với hai cạnh bên bằng nhau.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ có trung tuyến $AM=9$ cm, $BN=12$ cm cắt nhau tại $G$. Chứng minh $AB<14$ cm.`,
        goiY: R`$GA=6$ cm, $GB=8$ cm. Trong $\triangle GAB$: $AB<GA+GB=14$ cm.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ có trọng tâm $G$ trùng với giao điểm $I$ của ba đường phân giác. Chứng minh tam giác $ABC$ đều.`,
        goiY: R`Trung tuyến $AM$ cũng là phân giác. Nhân đôi $AM$ thành $AD$: $\widehat{CDA}=\widehat{BAM}=\widehat{CAM}$, nên $CA=CD=AB$. Tương tự $BA=BC$.` }
    ] }
  ] }
] };
})(window);
