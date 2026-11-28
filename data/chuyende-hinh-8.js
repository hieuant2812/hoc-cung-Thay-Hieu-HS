/* Chuyên đề hình học tự học – lớp 8 (KNTT): các dạng nâng cao về tứ giác, đường trung bình, định lí Thalès,
   tam giác đồng dạng, định lí Pythagore. Cấu trúc: xem assets/chuyende.js. Mọi đáp số đã được kiểm lại. */
(function (G) {
const R = String.raw;
(G.CHUYENDE_HINH = G.CHUYENDE_HINH || {})["8"] = { ten: "Hình học 8", cd: [

/* ================= CĐ 1 ================= */
{ ten: "Đường trung bình và bài toán trung điểm",
  mota: "Nhiều trung điểm trên hình là dấu hiệu dùng đường trung bình của tam giác, hình thang.",
  kt: [
    R`Đường trung bình của tam giác song song với cạnh thứ ba và bằng nửa cạnh ấy.`,
    R`Đường thẳng đi qua trung điểm một cạnh của tam giác và song song với cạnh thứ hai thì đi qua trung điểm cạnh thứ ba.`,
    R`Đường trung bình của hình thang song song với hai đáy và bằng nửa tổng hai đáy.`,
    R`Tứ giác có hai cạnh đối song song và bằng nhau là hình bình hành; hình bình hành có một góc vuông là hình chữ nhật, có hai cạnh kề bằng nhau là hình thoi.`
  ],
  dang: [
  { ten: "Dùng đường trung bình của tam giác",
    pp: [
      R`Tìm tam giác nhận hai trung điểm đã có làm trung điểm hai cạnh, rồi viết ra đường trung bình.`,
      R`Nếu mới có một trung điểm, **lấy thêm trung điểm** của một đoạn thích hợp để tạo đường trung bình.`,
      R`Chuyển độ dài và quan hệ song song qua các đường trung bình để kết luận.`
    ],
    luuY: [
      R`Đường trung bình nối trung điểm **hai cạnh** của tam giác. Đoạn nối trung điểm một cạnh với một đỉnh là đường trung tuyến, không phải đường trung bình.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tứ giác $ABCD$. Gọi $M$, $N$, $P$, $Q$ lần lượt là trung điểm của $AB$, $BC$, $CD$, $DA$. a) Chứng minh $MNPQ$ là hình bình hành. b) Tìm điều kiện của hai đường chéo $AC$, $BD$ để $MNPQ$ là hình chữ nhật; là hình thoi. c) Cho $AC=8$ cm, $BD=6$ cm. Tính chu vi $MNPQ$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(5,0.5)--(4,3.5)--(0.8,3)--cycle;
\draw (2.5,0.25)--(4.5,2)--(2.4,3.25)--(0.4,1.5)--cycle;
\draw[dashed] (0,0)--(4,3.5);
\draw[dashed] (5,0.5)--(0.8,3);
\node[below left] at (0,0){$A$};
\node[below right] at (5,0.5){$B$};
\node[above right] at (4,3.5){$C$};
\node[above left] at (0.8,3){$D$};
\node[below] at (2.5,0.25){$M$};
\node[right] at (4.5,2){$N$};
\node[above] at (2.4,3.25){$P$};
\node[left] at (0.4,1.5){$Q$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Mỗi cạnh của $MNPQ$ là đường trung bình của một tam giác có cạnh là đường chéo $AC$ hoặc $BD$. Mọi tính chất của $MNPQ$ đều quy về $AC$ và $BD$.`,
        R`**Bước 1.** Trong $\triangle ABC$: $MN$ là đường trung bình nên $MN\parallel AC$, $MN=\tfrac{AC}{2}$. Trong $\triangle ADC$: $QP$ là đường trung bình nên $QP\parallel AC$, $QP=\tfrac{AC}{2}$.`,
        R`**Bước 2.** Suy ra $MN\parallel QP$ và $MN=QP$, nên $MNPQ$ là hình bình hành (câu a). Tương tự $MQ\parallel BD$, $MQ=\tfrac{BD}{2}$.`,
        R`**Bước 3 (câu b).** $MN\parallel AC$, $MQ\parallel BD$ nên góc $\widehat{NMQ}$ bằng góc giữa $AC$ và $BD$. Hình bình hành $MNPQ$ là hình chữ nhật $\iff \widehat{NMQ}=90^\circ\iff AC\perp BD$. Là hình thoi $\iff MN=MQ\iff AC=BD$.`,
        R`**Bước 4 (câu c).** $MN=QP=4$ cm, $MQ=NP=3$ cm, chu vi $=2(4+3)=14$ cm (bằng $AC+BD$).`,
        R`**Kết luận.** a) $MNPQ$ là hình bình hành; b) hình chữ nhật khi $AC\perp BD$, hình thoi khi $AC=BD$; c) chu vi $14$ cm.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$, đường trung tuyến $AM$. Gọi $D$ là trung điểm của $AM$, tia $BD$ cắt $AC$ tại $E$. Chứng minh $AE=\dfrac13AC$ và $BD=3DE$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1,4)--(0,0)--(5,0)--cycle;
\draw (1,4)--(2.5,0);
\draw (0,0)--(2.33,2.67);
\draw[dashed] (2.5,0)--(3.67,1.33);
\node[above] at (1,4){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (5,0){$C$};
\node[below] at (2.5,0){$M$};
\node[left] at (1.75,2){$D$};
\node[above right] at (2.33,2.67){$E$};
\node[above right] at (3.67,1.33){$F$};
\end{tikzpicture}`,
      chuThich: R`Lấy thêm trung điểm $F$ của $EC$.`,
      giai: [
        R`**Phân tích.** Đề có hai trung điểm $M$ (của $BC$) và $D$ (của $AM$). Muốn so sánh $AE$ với $AC$, ta lấy thêm trung điểm $F$ của $EC$ để có hai đường trung bình nối tiếp nhau.`,
        R`**Bước 1.** Gọi $F$ là trung điểm của $EC$. Trong $\triangle BEC$: $M$, $F$ là trung điểm $BC$, $EC$ nên $MF$ là đường trung bình: $MF\parallel BE$ và $MF=\tfrac{BE}{2}$.`,
        R`**Bước 2.** Trong $\triangle AMF$: $D$ là trung điểm $AM$ và $DE\parallel MF$ (vì $DE$ nằm trên $BE$). Do đó $DE$ đi qua trung điểm của $AF$, tức $E$ là trung điểm $AF$, và $DE=\tfrac{MF}{2}$.`,
        R`**Bước 3.** Ta có $AE=EF$ (Bước 2) và $EF=FC$ (cách lấy $F$). Vậy $AE=EF=FC=\tfrac13AC$.`,
        R`**Bước 4.** $BE=2MF=2\cdot2DE=4DE$, nên $BD=BE-DE=3DE$.`,
        R`**Kết luận.** $AE=\tfrac13AC$ và $BD=3DE$. **Kiểm tra:** với $AC=9$ cm thì $AE=3$ cm, $EC=6$ cm.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$, trung tuyến $BM$, $CN$ cắt nhau tại $G$. Gọi $P$, $Q$ là trung điểm $GB$, $GC$. Chứng minh $MNPQ$ là hình bình hành.`,
        goiY: R`$MN$ và $PQ$ cùng song song và bằng $\tfrac{BC}{2}$ (đường trung bình của $\triangle ABC$ và $\triangle GBC$).` },
      { muc: "VDC", de: R`Cho tam giác $ABC$, trên cạnh $AC$ lấy $D$ sao cho $AD=\tfrac12DC$. Gọi $M$ là trung điểm $BC$, $I$ là giao điểm của $BD$ và $AM$. Chứng minh $AI=IM$.`,
        goiY: R`Gọi $E$ là trung điểm $DC$. $ME$ là đường trung bình của $\triangle BDC$ nên $ME\parallel BD$. Trong $\triangle AME$: $D$ là trung điểm $AE$ (vì $AD=DE$), $DI\parallel ME$ nên $I$ là trung điểm $AM$.` }
    ] },

  { ten: "Đường trung bình của hình thang, tứ giác có hai cạnh bằng nhau",
    pp: [
      R`Trong hình thang, đường thẳng nối trung điểm hai cạnh bên cắt hai đường chéo tại trung điểm của chúng.`,
      R`Với tứ giác có hai cạnh đối bằng nhau, lấy trung điểm hai đường chéo để tạo bốn đường trung bình, ghép thành một hình thoi.`
    ],
    luuY: [
      R`Đoạn nối trung điểm hai đường chéo của hình thang bằng **nửa hiệu** hai đáy, không phải nửa tổng.`
    ],
    vd: [
    { muc: "VD", de: R`Cho hình thang $ABCD$ ($AB\parallel CD$) có $AB=6$ cm, $CD=14$ cm. Gọi $M$, $N$ là trung điểm của $AD$, $BC$. Đoạn $MN$ cắt $BD$, $AC$ lần lượt tại $I$, $K$. Tính $MN$, $MI$, $IK$, $KN$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.5,3)--(4,3)--(7,0)--(0,0)--cycle;
\draw (1.5,3)--(7,0);
\draw (4,3)--(0,0);
\draw (0.75,1.5)--(5.5,1.5);
\node[above] at (1.5,3){$A$};
\node[above] at (4,3){$B$};
\node[below right] at (7,0){$C$};
\node[below left] at (0,0){$D$};
\node[left] at (0.75,1.5){$M$};
\node[right] at (5.5,1.5){$N$};
\node[above] at (2,1.5){$I$};
\node[above] at (4.25,1.5){$K$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $MN$ là đường trung bình của hình thang nên song song với hai đáy. Mỗi đoạn $MI$, $IK$, $KN$ là đường trung bình (hoặc hiệu hai đường trung bình) của một tam giác.`,
        R`**Bước 1.** $MN=\dfrac{AB+CD}{2}=\dfrac{6+14}{2}=10$ cm và $MN\parallel AB\parallel CD$.`,
        R`**Bước 2.** Trong $\triangle ABD$: $M$ là trung điểm $AD$, $MI\parallel AB$ nên $I$ là trung điểm $BD$ và $MI=\tfrac{AB}{2}=3$ cm.`,
        R`**Bước 3.** Trong $\triangle ABC$: $N$ là trung điểm $BC$, $NK\parallel AB$ nên $K$ là trung điểm $AC$ và $KN=\tfrac{AB}{2}=3$ cm.`,
        R`**Bước 4.** $IK=MN-MI-KN=10-3-3=4$ cm. (Kiểm tra: $IK=\tfrac{CD-AB}{2}=\tfrac{14-6}{2}=4$ cm.)`,
        R`**Kết luận.** $MN=10$ cm, $MI=KN=3$ cm, $IK=4$ cm.`
      ] },
    { muc: "VDC", de: R`Cho tứ giác $ABCD$ có $AD=BC$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $CD$; $E$, $F$ lần lượt là trung điểm của $BD$, $AC$. Chứng minh $MENF$ là hình thoi, suy ra $MN\perp EF$.`,
      giai: [
        R`**Phân tích.** Bốn cạnh $ME$, $EN$, $NF$, $FM$ đều là đường trung bình của các tam giác có cạnh $AD$ hoặc $BC$. Vì $AD=BC$, bốn cạnh bằng nhau.`,
        R`**Bước 1.** Trong $\triangle ABD$: $ME$ là đường trung bình, $ME=\tfrac{AD}{2}$. Trong $\triangle ACD$: $FN$ là đường trung bình, $FN=\tfrac{AD}{2}$.`,
        R`**Bước 2.** Trong $\triangle ABC$: $MF$ là đường trung bình, $MF=\tfrac{BC}{2}$. Trong $\triangle BCD$: $EN$ là đường trung bình, $EN=\tfrac{BC}{2}$.`,
        R`**Bước 3.** Vì $AD=BC$ nên $ME=EN=NF=FM$. Tứ giác $MENF$ có bốn cạnh bằng nhau nên là hình thoi.`,
        R`**Bước 4.** Trong hình thoi, hai đường chéo vuông góc với nhau: $MN\perp EF$.`,
        R`**Kết luận.** $MENF$ là hình thoi và $MN\perp EF$. **Lưu ý:** nếu $E\equiv F$ (khi $ABCD$ là hình bình hành) thì hình thoi suy biến; bài toán xét $E\ne F$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Hình thang $ABCD$ ($AB\parallel CD$) có đường trung bình $MN=12$ cm, đoạn nối trung điểm hai đường chéo dài $4$ cm. Tính $AB$, $CD$ ($AB<CD$).`,
        goiY: R`$AB+CD=24$, $CD-AB=8$, nên $CD=16$ cm, $AB=8$ cm.` },
      { muc: "VDC", de: R`Cho tứ giác $ABCD$ có $AD=BC$, $M$, $N$ là trung điểm $AB$, $CD$. Đường thẳng $MN$ cắt các đường thẳng $AD$, $BC$ tại $P$, $Q$. Chứng minh $\widehat{APM}=\widehat{BQM}$.`,
        goiY: R`Dùng hình thoi $MENF$ ở Ví dụ 2: $MN$ là phân giác của $\widehat{EMF}$; $ME\parallel AD$, $MF\parallel BC$ nên hai góc cần chứng minh lần lượt bằng $\widehat{EMN}$ và $\widehat{FMN}$ (đồng vị).` }
    ] }
  ] },

/* ================= CĐ 2 ================= */
{ ten: "Định lí Thalès và tính chất đường phân giác",
  mota: "Biến tỉ số đoạn thẳng thành đẳng thức; dựng đường song song để có tỉ số.",
  kt: [
    R`Định lí Thalès: đường thẳng song song với một cạnh của tam giác, cắt hai cạnh còn lại thì định ra trên hai cạnh đó những đoạn thẳng tương ứng tỉ lệ. Hệ quả: $\dfrac{AM}{AB}=\dfrac{AN}{AC}=\dfrac{MN}{BC}$.`,
    R`Định lí Thalès đảo: nếu $\dfrac{AM}{AB}=\dfrac{AN}{AC}$ thì $MN\parallel BC$.`,
    R`Tính chất đường phân giác: $AD$ là phân giác của $\triangle ABC$ thì $\dfrac{DB}{DC}=\dfrac{AB}{AC}$.`
  ],
  dang: [
  { ten: "Kẻ đường song song để tạo tỉ số",
    pp: [
      R`Xác định các đoạn trong tỉ số cần chứng minh, chọn một tam giác chứa chúng và có một đường song song với cạnh.`,
      R`Nếu chưa có, **kẻ thêm** đường song song qua một điểm đặc biệt (trung điểm, trọng tâm, đỉnh).`,
      R`Nối các tỉ số bằng một tỉ số trung gian chung.`
    ],
    luuY: [
      R`Phải viết tỉ số đúng thứ tự: đoạn trên cùng một cạnh, cùng tính từ đỉnh chung của tam giác.`
    ],
    vd: [
    { muc: "VD", de: R`Cho hình thang $ABCD$ ($AB\parallel CD$), $O$ là giao điểm hai đường chéo. Đường thẳng qua $O$ song song với $AB$ cắt $AD$, $BC$ lần lượt tại $E$, $F$. a) Chứng minh $OE=OF$. b) Chứng minh $\dfrac1{OE}=\dfrac1{AB}+\dfrac1{CD}$. c) Cho $AB=4$ cm, $CD=12$ cm. Tính $EF$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.5,3)--(3.5,3)--(6,0)--(0,0)--cycle;
\draw (1.5,3)--(6,0);
\draw (3.5,3)--(0,0);
\draw (1.12,2.25)--(4.12,2.25);
\node[above] at (1.5,3){$A$};
\node[above] at (3.5,3){$B$};
\node[below right] at (6,0){$C$};
\node[below left] at (0,0){$D$};
\node[below] at (2.62,2.25){$O$};
\node[left] at (1.12,2.25){$E$};
\node[right] at (4.12,2.25){$F$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $OE$ và $OF$ nằm ở hai tam giác $ADC$ và $BDC$ có chung cạnh $DC$. Chứng minh hai tỉ số $\tfrac{OE}{DC}$ và $\tfrac{OF}{DC}$ bằng nhau.`,
        R`**Bước 1.** $AB\parallel CD$ nên theo hệ quả của định lí Thalès (dạng mở rộng, hai đường thẳng $AC$, $BD$ cắt nhau tại $O$) $\dfrac{OA}{OC}=\dfrac{OB}{OD}$, suy ra $\dfrac{OA}{AC}=\dfrac{OB}{BD}$.`,
        R`**Bước 2.** Trong $\triangle ADC$: $OE\parallel DC$ nên $\dfrac{OE}{DC}=\dfrac{AO}{AC}$. Trong $\triangle BDC$: $OF\parallel DC$ nên $\dfrac{OF}{DC}=\dfrac{BO}{BD}$. Từ Bước 1: $OE=OF$ (câu a).`,
        R`**Bước 3 (câu b).** Trong $\triangle DAB$: $OE\parallel AB$ nên $\dfrac{OE}{AB}=\dfrac{DE}{DA}$. Trong $\triangle ADC$: $\dfrac{OE}{DC}=\dfrac{AE}{AD}$. Cộng lại: $\dfrac{OE}{AB}+\dfrac{OE}{CD}=\dfrac{DE+AE}{AD}=1$. Chia hai vế cho $OE$: $\dfrac1{AB}+\dfrac1{CD}=\dfrac1{OE}$.`,
        R`**Bước 4 (câu c).** $\dfrac1{OE}=\dfrac14+\dfrac1{12}=\dfrac13$, nên $OE=3$ cm, $EF=2OE=6$ cm.`,
        R`**Kết luận.** a) $OE=OF$; b) đúng; c) $EF=6$ cm.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$, $G$ là trọng tâm. Một đường thẳng đi qua $G$ cắt các cạnh $AB$, $AC$ lần lượt tại $P$, $Q$. Chứng minh $\dfrac{AB}{AP}+\dfrac{AC}{AQ}=3$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.5,4.5)--(0,0)--(6,0)--cycle;
\draw (0.38,1.12)--(4.2,1.8);
\draw[dashed] (1.5,4.5)--(3.17,-0.5);
\draw[dashed] (0,0)--(2.83,0.5);
\draw[dashed] (6,0)--(3.17,-0.5);
\fill (2.5,1.5) circle (2pt);
\node[above] at (1.5,4.5){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (6,0){$C$};
\node[below] at (3,0){$M$};
\node[above left] at (2.5,1.5){$G$};
\node[left] at (0.38,1.12){$P$};
\node[above right] at (4.2,1.8){$Q$};
\node[right] at (2.83,0.5){$D$};
\node[below] at (3.17,-0.5){$E$};
\end{tikzpicture}`,
      chuThich: R`Qua $B$, $C$ kẻ các đường song song với $PQ$, cắt đường thẳng $AM$ tại $D$, $E$.`,
      giai: [
        R`**Phân tích.** Hai tỉ số $\tfrac{AB}{AP}$ và $\tfrac{AC}{AQ}$ nằm trên hai cạnh khác nhau. Kẻ qua $B$, $C$ các đường song song với $PQ$ để đưa cả hai về **cùng đường thẳng** $AM$, rồi so với $AG$.`,
        R`**Bước 1.** Gọi $M$ là trung điểm $BC$. Qua $B$, $C$ kẻ các đường thẳng song song với $PQ$, cắt đường thẳng $AM$ tại $D$, $E$.`,
        R`**Bước 2.** Trong $\triangle ABD$: $PG\parallel BD$ nên $\dfrac{AB}{AP}=\dfrac{AD}{AG}$. Trong $\triangle ACE$: $QG\parallel CE$ nên $\dfrac{AC}{AQ}=\dfrac{AE}{AG}$.`,
        R`**Bước 3.** $\triangle BMD=\triangle CME$ (g.c.g: $MB=MC$, $\widehat{BMD}=\widehat{CME}$ đối đỉnh, $\widehat{MBD}=\widehat{MCE}$ so le trong vì $BD\parallel CE$). Suy ra $MD=ME$.`,
        R`**Bước 4.** $D$ nằm giữa $A$ và $M$, $E$ nằm trên tia đối của tia $MA$ nên $AD+AE=(AM-MD)+(AM+ME)=2AM$.`,
        R`**Bước 5.** Cộng hai tỉ số ở Bước 2: $\dfrac{AB}{AP}+\dfrac{AC}{AQ}=\dfrac{AD+AE}{AG}=\dfrac{2AM}{\tfrac23AM}=3$.`,
        R`**Kết luận.** $\dfrac{AB}{AP}+\dfrac{AC}{AQ}=3$. **Thử lại:** nếu $PQ\parallel BC$ thì $\tfrac{AP}{AB}=\tfrac{AQ}{AC}=\tfrac23$, tổng bằng $\tfrac32+\tfrac32=3$, đúng.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$, điểm $D$ trên $BC$ với $BD=\tfrac13BC$. Qua $D$ kẻ đường song song với $AB$ cắt $AC$ tại $E$; qua $E$ kẻ đường song song với $BC$ cắt $AB$ tại $F$. Cho $AB=9$ cm. Tính $DE$, $AF$.`,
        goiY: R`$\tfrac{DE}{AB}=\tfrac{CD}{CB}=\tfrac23$ nên $DE=6$ cm. $BDEF$ là hình bình hành nên $BF=DE=6$ cm, $AF=3$ cm.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$, điểm $O$ nằm trong tam giác. Các tia $AO$, $BO$, $CO$ cắt cạnh đối diện tại $D$, $E$, $F$. Chứng minh $\dfrac{OD}{AD}+\dfrac{OE}{BE}+\dfrac{OF}{CF}=1$.`,
        goiY: R`$\dfrac{OD}{AD}=\dfrac{S_{OBC}}{S_{ABC}}$ (hai tam giác chung đáy $BC$, tỉ số hai đường cao bằng $\tfrac{OD}{AD}$ theo Thalès). Cộng ba tỉ số: $\dfrac{S_{OBC}+S_{OCA}+S_{OAB}}{S_{ABC}}=1$.` }
    ] },

  { ten: "Tính chất đường phân giác trong và ngoài",
    pp: [
      R`Phân giác trong $AD$: $\dfrac{DB}{DC}=\dfrac{AB}{AC}$, từ đó $DB=\dfrac{a\cdot c}{b+c}$, $DC=\dfrac{a\cdot b}{b+c}$ (với $a=BC$, $b=CA$, $c=AB$).`,
      R`Phân giác ngoài $AE$ ($E$ trên đường thẳng $BC$, $AB\ne AC$): cũng có $\dfrac{EB}{EC}=\dfrac{AB}{AC}$.`,
      R`Giao điểm $I$ của các phân giác: dùng tính chất phân giác trong $\triangle ABD$ để tính $\dfrac{AI}{ID}$.`
    ],
    luuY: [
      R`Phân giác ngoài chỉ cắt đường thẳng $BC$ khi $AB\ne AC$; $E$ nằm ngoài đoạn $BC$, về phía đỉnh có cạnh kề ngắn hơn.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ có $AB=6$ cm, $AC=9$ cm, $BC=10$ cm. Phân giác trong $AD$, phân giác ngoài tại $A$ cắt đường thẳng $BC$ tại $E$. Tính $DB$, $DC$, $EB$, $DE$.`,
      hinh: R`\begin{tikzpicture}[scale=0.5]
\draw (2.75,5.33)--(0,0)--(10,0)--cycle;
\draw (2.75,5.33)--(4,0);
\node[above] at (2.75,5.33){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (10,0){$C$};
\node[below] at (4,0){$D$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Áp dụng tính chất phân giác trong và ngoài, cùng tỉ số $\tfrac{AB}{AC}=\tfrac69=\tfrac23$.`,
        R`**Bước 1.** $\dfrac{DB}{DC}=\dfrac23$ và $DB+DC=10$, nên $DB=\dfrac{2}{5}\cdot10=4$ cm, $DC=6$ cm.`,
        R`**Bước 2.** $AB<AC$ nên $E$ nằm trên tia đối của tia $BC$: $EC=EB+10$. $\dfrac{EB}{EC}=\dfrac23\Rightarrow 3EB=2(EB+10)\Rightarrow EB=20$ cm.`,
        R`**Bước 3.** $DE=EB+BD=20+4=24$ cm.`,
        R`**Kết luận.** $DB=4$ cm, $DC=6$ cm, $EB=20$ cm, $DE=24$ cm. **Nhận xét:** $\widehat{DAE}=90^\circ$ (hai phân giác trong, ngoài vuông góc).`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ có $BC=a$, $CA=b$, $AB=c$. Phân giác $AD$ cắt phân giác $BE$ tại $I$. a) Chứng minh $\dfrac{AI}{ID}=\dfrac{b+c}{a}$. b) Áp dụng với $a=10$, $b=9$, $c=6$ (cm): tính $\dfrac{AI}{ID}$ và $\dfrac{AI}{AD}$.`,
      giai: [
        R`**Phân tích.** $BI$ là phân giác của $\triangle ABD$ (góc $B$), nên $\tfrac{AI}{ID}=\tfrac{BA}{BD}$. Chỉ cần tính $BD$ theo $a$, $b$, $c$.`,
        R`**Bước 1.** Trong $\triangle ABC$, phân giác $AD$: $\dfrac{DB}{DC}=\dfrac cb$, nên $\dfrac{DB}{a}=\dfrac{c}{b+c}$, tức $DB=\dfrac{ac}{b+c}$.`,
        R`**Bước 2.** Trong $\triangle ABD$, $BI$ là phân giác góc $B$: $\dfrac{AI}{ID}=\dfrac{BA}{BD}=c:\dfrac{ac}{b+c}=\dfrac{b+c}{a}$ (câu a).`,
        R`**Bước 3 (câu b).** $\dfrac{AI}{ID}=\dfrac{9+6}{10}=\dfrac32$. Khi đó $\dfrac{AI}{AD}=\dfrac{AI}{AI+ID}=\dfrac{3}{3+2}=\dfrac35$.`,
        R`**Kết luận.** a) $\dfrac{AI}{ID}=\dfrac{b+c}{a}$; b) $\dfrac{AI}{ID}=\dfrac32$, $\dfrac{AI}{AD}=\dfrac35$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Tam giác $ABC$ có $AB=8$ cm, $AC=12$ cm, phân giác $AD$ với $DC-DB=2$ cm. Tính $BC$.`,
        goiY: R`$\tfrac{DB}{DC}=\tfrac23$, $DC-DB=2$ nên $DB=4$, $DC=6$, $BC=10$ cm.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ có các phân giác $AD$, $BE$, $CF$. Chứng minh $\dfrac{DB}{DC}\cdot\dfrac{EC}{EA}\cdot\dfrac{FA}{FB}=1$.`,
        goiY: R`Thay mỗi tỉ số bằng tỉ số hai cạnh kề: $\dfrac cb\cdot\dfrac ac\cdot\dfrac ba=1$.` }
    ] }
  ] },

/* ================= CĐ 3 ================= */
{ ten: "Tam giác đồng dạng: hệ thức và tỉ số diện tích",
  mota: R`Biến đẳng thức tích $a\cdot b=c\cdot d$ thành tỉ số $\tfrac ac=\tfrac db$ rồi tìm hai tam giác đồng dạng.`,
  kt: [
    R`Ba trường hợp đồng dạng: c.c.c, c.g.c, g.g. Hai tam giác vuông đồng dạng khi có một góc nhọn bằng nhau, hoặc hai cạnh góc vuông tỉ lệ.`,
    R`Nếu $\triangle A'B'C'\backsim\triangle ABC$ theo tỉ số $k$ thì tỉ số chu vi bằng $k$, tỉ số diện tích bằng $k^2$.`,
    R`Trong tam giác vuông $ABC$ (vuông tại $A$), đường cao $AH$: $AB^2=BH\cdot BC$, $AC^2=CH\cdot CB$, $AH^2=HB\cdot HC$ (chứng minh bằng tam giác đồng dạng).`
  ],
  dang: [
  { ten: "Chứng minh hệ thức tích các đoạn thẳng",
    pp: [
      R`Đưa đẳng thức $MA\cdot MB=MC\cdot MD$ về tỉ số $\dfrac{MA}{MC}=\dfrac{MD}{MB}$.`,
      R`Bốn đoạn trong tỉ số là cạnh của hai tam giác: $\triangle MAD$ và $\triangle MCB$. Chứng minh chúng đồng dạng (thường g.g).`,
      R`Với tổng các tích, tách từng tích ra rồi cộng lại.`
    ],
    luuY: [
      R`Viết tam giác đồng dạng phải đúng thứ tự đỉnh tương ứng, nếu không tỉ số sẽ sai.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ có ba góc nhọn, hai đường cao $BD$, $CE$ cắt nhau tại $H$. a) Chứng minh $AE\cdot AB=AD\cdot AC$. b) Chứng minh $\triangle AED\backsim\triangle ACB$. c) Chứng minh $HB\cdot HD=HC\cdot HE$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.8,4)--(0,0)--(5,0)--cycle;
\draw (0,0)--(3.05,2.44);
\draw (5,0)--(0.84,1.87);
\draw (3.05,2.44)--(0.84,1.87);
\draw[dashed] (1.8,4)--(1.8,0);
\node[above] at (1.8,4){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (5,0){$C$};
\node[above right] at (3.05,2.44){$D$};
\node[left] at (0.84,1.87){$E$};
\node[right] at (1.8,1.44){$H$};
\node[below] at (1.8,0){$K$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Câu a: $AE\cdot AB=AD\cdot AC\iff\tfrac{AE}{AC}=\tfrac{AD}{AB}$: xét hai tam giác vuông $ABD$, $ACE$.`,
        R`**Bước 1.** $\triangle ABD$ vuông tại $D$ và $\triangle ACE$ vuông tại $E$ có chung góc $A$, nên $\triangle ABD\backsim\triangle ACE$ (g.g). Suy ra $\dfrac{AB}{AC}=\dfrac{AD}{AE}$, tức $AE\cdot AB=AD\cdot AC$ (câu a).`,
        R`**Bước 2 (câu b).** Từ câu a: $\dfrac{AE}{AC}=\dfrac{AD}{AB}$. Hai tam giác $AED$ và $ACB$ có chung góc $A$ và hai cạnh kề tỉ lệ nên $\triangle AED\backsim\triangle ACB$ (c.g.c).`,
        R`**Bước 3 (câu c).** $\triangle HEB$ (vuông tại $E$) và $\triangle HDC$ (vuông tại $D$) có $\widehat{EHB}=\widehat{DHC}$ (đối đỉnh) nên đồng dạng (g.g): $\dfrac{HE}{HD}=\dfrac{HB}{HC}$, suy ra $HB\cdot HD=HC\cdot HE$.`,
        R`**Kết luận.** Cả ba đẳng thức đều đúng. **Hệ quả:** $\widehat{AED}=\widehat{ACB}$.`
      ] },
    { muc: "VDC", de: R`Với hình ở Ví dụ 1, gọi $K$ là giao điểm của $AH$ và $BC$. Chứng minh $BH\cdot BD+CH\cdot CE=BC^2$.`,
      giai: [
        R`**Phân tích.** Tổng hai tích bằng $BC^2=BC\cdot(BK+KC)$. Ta chứng minh riêng $BH\cdot BD=BK\cdot BC$ và $CH\cdot CE=CK\cdot CB$.`,
        R`**Bước 1.** $H$ là trực tâm nên $AK\perp BC$ tại $K$, $K$ nằm giữa $B$ và $C$ (tam giác nhọn).`,
        R`**Bước 2.** $\triangle BKH$ (vuông tại $K$) và $\triangle BDC$ (vuông tại $D$) có chung góc $B$ nên đồng dạng (g.g): $\dfrac{BK}{BD}=\dfrac{BH}{BC}$, suy ra $BH\cdot BD=BK\cdot BC$.`,
        R`**Bước 3.** Tương tự $\triangle CKH\backsim\triangle CEB$ (g.g, chung góc $C$): $CH\cdot CE=CK\cdot CB$.`,
        R`**Bước 4.** Cộng lại: $BH\cdot BD+CH\cdot CE=BC\cdot(BK+CK)=BC\cdot BC=BC^2$.`,
        R`**Kết luận.** $BH\cdot BD+CH\cdot CE=BC^2$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho hình bình hành $ABCD$, điểm $E$ trên tia đối của tia $DA$. $BE$ cắt $CD$ tại $F$, cắt $AC$ tại $O$. Chứng minh $OB^2=OF\cdot OE$.`,
        goiY: R`$AB\parallel CF$: $\tfrac{OF}{OB}=\tfrac{OC}{OA}$. $AE\parallel BC$: $\tfrac{OB}{OE}=\tfrac{OC}{OA}$. Suy ra $\tfrac{OF}{OB}=\tfrac{OB}{OE}$.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ nhọn, các đường cao $AK$, $BD$, $CE$ cắt nhau tại $H$. Chứng minh $AH\cdot AK+BH\cdot BD+CH\cdot CE=\dfrac{AB^2+BC^2+CA^2}{2}$.`,
        goiY: R`Như Ví dụ 2: $BH\cdot BD+CH\cdot CE=BC^2$, $AH\cdot AK+BH\cdot BD=AB^2$, $AH\cdot AK+CH\cdot CE=AC^2$. Cộng ba đẳng thức rồi chia $2$.` }
    ] },

  { ten: "Đồng dạng trong tam giác vuông, tỉ số diện tích",
    pp: [
      R`Đường cao $AH$ của tam giác vuông tạo ra ba tam giác vuông đồng dạng: $\triangle HBA\backsim\triangle ABC\backsim\triangle HAC$.`,
      R`Tỉ số diện tích hai tam giác đồng dạng bằng bình phương tỉ số đồng dạng; tìm tỉ số đồng dạng trước rồi bình phương.`
    ],
    luuY: [
      R`Tỉ số diện tích là $k^2$, **không phải** $k$. Nhiều bạn quên bình phương.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$, $AB=6$ cm, $AC=8$ cm, đường cao $AH$. a) Tính $BC$. b) Chứng minh $AB^2=BH\cdot BC$, từ đó tính $BH$, $CH$. c) Tính $AH$ và tỉ số diện tích $\dfrac{S_{HBA}}{S_{ABC}}$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(0,3)--(4,0)--cycle;
\draw (0,0)--(1.44,1.92);
\node[below left] at (0,0){$A$};
\node[above left] at (0,3){$B$};
\node[below right] at (4,0){$C$};
\node[above right] at (1.44,1.92){$H$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $BC$ tính bằng Pythagore. $\triangle HBA\backsim\triangle ABC$ cho hệ thức $AB^2=BH\cdot BC$ và tỉ số đồng dạng $\tfrac{AB}{BC}$.`,
        R`**Bước 1.** $BC^2=6^2+8^2=100$, nên $BC=10$ cm.`,
        R`**Bước 2.** $\triangle HBA$ (vuông tại $H$) và $\triangle ABC$ (vuông tại $A$) có chung góc $B$ nên $\triangle HBA\backsim\triangle ABC$ (g.g): $\dfrac{HB}{AB}=\dfrac{AB}{BC}$, tức $AB^2=BH\cdot BC$. Do đó $BH=\dfrac{36}{10}=3{,}6$ cm, $CH=10-3{,}6=6{,}4$ cm.`,
        R`**Bước 3.** Từ $\triangle HBA\backsim\triangle ABC$: $\dfrac{AH}{AC}=\dfrac{AB}{BC}$, nên $AH=\dfrac{6\cdot8}{10}=4{,}8$ cm.`,
        R`**Bước 4.** Tỉ số đồng dạng $k=\dfrac{AB}{BC}=\dfrac{6}{10}=\dfrac35$, nên $\dfrac{S_{HBA}}{S_{ABC}}=k^2=\dfrac{9}{25}$.`,
        R`**Kết luận.** $BC=10$ cm, $BH=3{,}6$ cm, $CH=6{,}4$ cm, $AH=4{,}8$ cm, tỉ số diện tích $\tfrac9{25}$. **Thử lại:** $S_{HBA}=\tfrac12\cdot3{,}6\cdot4{,}8=8{,}64$; $S_{ABC}=24$; $\tfrac{8{,}64}{24}=0{,}36=\tfrac9{25}$.`
      ] },
    { muc: "VDC", de: R`Qua điểm $O$ nằm trong tam giác $ABC$, kẻ ba đường thẳng lần lượt song song với ba cạnh. Chúng tạo thành ba tam giác nhỏ (mỗi tam giác có một đỉnh là $O$) có diện tích $S_1=4$, $S_2=9$, $S_3=16$ (cm$^2$). Tính diện tích $S$ của tam giác $ABC$.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (1.2,4)--(0,0)--(6,0)--cycle;
\draw (0.39,1.3)--(4.44,1.3);
\draw (2.21,0)--(2.97,2.53);
\draw (4.16,0)--(0.83,2.77);
\fill (2.6,1.3) circle (2pt);
\node[above] at (1.2,4){$A$};
\node[below left] at (0,0){$B$};
\node[below right] at (6,0){$C$};
\node[below right] at (2.6,1.3){$O$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Mỗi tam giác nhỏ có ba cạnh song song với ba cạnh của $\triangle ABC$ nên đồng dạng với $\triangle ABC$. Tỉ số đồng dạng bằng $\sqrt{\tfrac{S_i}{S}}$. Cần tìm quan hệ giữa ba tỉ số này.`,
        R`**Bước 1.** Gọi ba tam giác nhỏ là $T_1$, $T_2$, $T_3$; mỗi tam giác có một cạnh song song với $BC$, độ dài lần lượt $x_1$, $x_2$, $x_3$. Vì $T_i\backsim\triangle ABC$ nên $\dfrac{x_i}{BC}=\sqrt{\dfrac{S_i}{S}}$.`,
        R`**Bước 2.** Tam giác nhỏ nằm sát cạnh $BC$ có cạnh $x_1$ nằm trên $BC$. Hai phần còn lại của $BC$ là cạnh của hai hình bình hành, mỗi phần bằng cạnh song song với $BC$ của một trong hai tam giác nhỏ kia. Do đó $x_1+x_2+x_3=BC$.`,
        R`**Bước 3.** Chia cho $BC$: $\sqrt{\dfrac{S_1}{S}}+\sqrt{\dfrac{S_2}{S}}+\sqrt{\dfrac{S_3}{S}}=1$, tức $\sqrt S=\sqrt{S_1}+\sqrt{S_2}+\sqrt{S_3}$.`,
        R`**Bước 4.** $\sqrt S=2+3+4=9$, nên $S=81$ cm$^2$.`,
        R`**Kết luận.** $S=81$ cm$^2$.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Tam giác $ABC$ vuông tại $A$, đường cao $AH$, $BH=9$ cm, $CH=16$ cm. Tính $AH$, $AB$, $AC$.`,
        goiY: R`$\triangle HBA\backsim\triangle HAC$ cho $AH^2=9\cdot16=144$, $AH=12$ cm. $AB^2=9\cdot25=225$, $AB=15$ cm; $AC^2=16\cdot25=400$, $AC=20$ cm.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ có diện tích $45$ cm$^2$. Trên $AB$ lấy $M$ với $AM=\tfrac13AB$; qua $M$ kẻ đường song song với $BC$ cắt $AC$ tại $N$. Tính diện tích tứ giác $MNCB$.`,
        goiY: R`$\triangle AMN\backsim\triangle ABC$ tỉ số $\tfrac13$, $S_{AMN}=\tfrac19\cdot45=5$ cm$^2$, nên $S_{MNCB}=40$ cm$^2$.` }
    ] }
  ] },

/* ================= CĐ 4 ================= */
{ ten: "Định lí Pythagore và bài toán cực trị hình học",
  mota: "Dùng Pythagore để lập hệ thức bình phương; tìm giá trị lớn nhất, nhỏ nhất của độ dài, diện tích.",
  kt: [
    R`Định lí Pythagore: $\triangle ABC$ vuông tại $A\iff BC^2=AB^2+AC^2$.`,
    R`Đường vuông góc ngắn hơn đường xiên; đường chéo hình chữ nhật bằng nhau.`,
    R`Với mọi số $t$: $(t-a)^2\ge0$, dấu bằng khi $t=a$. Dùng để tìm giá trị nhỏ nhất của biểu thức bậc hai.`
  ],
  dang: [
  { ten: "Hệ thức bình phương nhờ định lí Pythagore",
    pp: [
      R`Kẻ thêm các đường vuông góc để tạo các tam giác vuông chứa các đoạn cần tính.`,
      R`Viết Pythagore cho từng tam giác vuông, rồi cộng hoặc trừ để khử các đoạn trung gian.`
    ],
    luuY: [
      R`Pythagore chỉ dùng trong **tam giác vuông**; phải chỉ ra góc vuông trước khi viết.`
    ],
    vd: [
    { muc: "VD", de: R`Cho tứ giác $ABCD$ có hai đường chéo vuông góc tại $O$. a) Chứng minh $AB^2+CD^2=AD^2+BC^2$. b) Biết $AB=5$, $BC=6$, $CD=7$ (cm). Tính $AD$.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0,2)--(2,0)--(5,2)--(2,4.5)--cycle;
\draw (0,2)--(5,2);
\draw (2,0)--(2,4.5);
\node[left] at (0,2){$A$};
\node[below] at (2,0){$B$};
\node[right] at (5,2){$C$};
\node[above] at (2,4.5){$D$};
\node[below right] at (2,2){$O$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Bốn cạnh là cạnh huyền của bốn tam giác vuông tại $O$. Viết Pythagore cho cả bốn và so sánh.`,
        R`**Bước 1.** $AB^2=OA^2+OB^2$, $CD^2=OC^2+OD^2$; cộng lại: $AB^2+CD^2=OA^2+OB^2+OC^2+OD^2$.`,
        R`**Bước 2.** $AD^2=OA^2+OD^2$, $BC^2=OB^2+OC^2$; cộng lại: $AD^2+BC^2=OA^2+OB^2+OC^2+OD^2$.`,
        R`**Bước 3.** Hai tổng bằng nhau nên $AB^2+CD^2=AD^2+BC^2$ (câu a).`,
        R`**Bước 4 (câu b).** $AD^2=25+49-36=38$, nên $AD=\sqrt{38}\approx6{,}16$ cm.`,
        R`**Kết luận.** a) đúng; b) $AD=\sqrt{38}$ cm.`
      ] },
    { muc: "VDC", de: R`Cho hình chữ nhật $ABCD$ và điểm $M$ bất kì nằm trong hình chữ nhật. a) Chứng minh $MA^2+MC^2=MB^2+MD^2$. b) Biết $MA=3$, $MB=4$, $MC=5$ (cm). Tính $MD$.`,
      giai: [
        R`**Phân tích.** Kẻ qua $M$ hai đường vuông góc với các cạnh, chia hình chữ nhật thành bốn hình chữ nhật nhỏ. Mỗi đoạn $MA$, $MB$, $MC$, $MD$ là đường chéo của một hình chữ nhật nhỏ.`,
        R`**Bước 1.** Gọi $P$, $Q$, $R$, $S$ là hình chiếu của $M$ trên $AB$, $BC$, $CD$, $DA$. Đặt $MP=p$, $MQ=q$, $MR=r$, $MS=s$. Ta có $AP=s$, $PB=q$ (các tứ giác $APMS$, $PBQM$ là hình chữ nhật).`,
        R`**Bước 2.** Pythagore: $MA^2=p^2+s^2$, $MB^2=p^2+q^2$, $MC^2=r^2+q^2$, $MD^2=r^2+s^2$.`,
        R`**Bước 3.** $MA^2+MC^2=p^2+q^2+r^2+s^2=MB^2+MD^2$ (câu a).`,
        R`**Bước 4 (câu b).** $MD^2=9+25-16=18$, nên $MD=\sqrt{18}\approx4{,}24$ cm.`,
        R`**Kết luận.** a) đúng; b) $MD=\sqrt{18}$ cm.`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Cho tam giác $ABC$ vuông tại $A$, $D$ nằm trên cạnh $AC$. Chứng minh $BC^2-BD^2=AC^2-AD^2$.`,
        goiY: R`$BC^2=AB^2+AC^2$, $BD^2=AB^2+AD^2$; trừ vế theo vế.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ nhọn, đường cao $AH$. Chứng minh $AB^2-AC^2=HB^2-HC^2$, rồi tính $HB$ khi $AB=13$, $AC=15$, $BC=14$.`,
        goiY: R`$AB^2=AH^2+HB^2$, $AC^2=AH^2+HC^2$. Với số liệu: $HB^2-HC^2=-56$, $HB+HC=14$ nên $HB-HC=-4$, $HB=5$ cm.` }
    ] },

  { ten: "Tìm giá trị lớn nhất, nhỏ nhất của độ dài, diện tích",
    pp: [
      R`Đặt độ dài thay đổi là $x$, biểu diễn đại lượng cần tìm cực trị theo $x$, rồi đưa về dạng $a(x-m)^2+n$.`,
      R`Hoặc chuyển đoạn cần tìm về một đoạn khác (đường chéo hình chữ nhật, đường xiên) rồi so sánh với đường vuông góc.`,
      R`Luôn chỉ ra vị trí đạt cực trị.`
    ],
    luuY: [
      R`Phải kiểm tra giá trị $x$ đạt cực trị nằm trong miền cho phép (điểm phải thuộc cạnh).`
    ],
    vd: [
    { muc: "VD", de: R`Cho hình vuông $ABCD$ cạnh $4$ cm. Trên các cạnh $AB$, $BC$, $CD$, $DA$ lấy $E$, $F$, $G$, $H$ sao cho $AE=BF=CG=DH=x$ ($0<x<4$). a) Chứng minh $EFGH$ là hình vuông. b) Tìm $x$ để diện tích $EFGH$ nhỏ nhất.`,
      hinh: R`\begin{tikzpicture}[scale=0.7]
\draw (0,0)--(4,0)--(4,4)--(0,4)--cycle;
\draw (1,0)--(4,1)--(3,4)--(0,3)--cycle;
\node[below left] at (0,0){$A$};
\node[below right] at (4,0){$B$};
\node[above right] at (4,4){$C$};
\node[above left] at (0,4){$D$};
\node[below] at (1,0){$E$};
\node[right] at (4,1){$F$};
\node[above] at (3,4){$G$};
\node[left] at (0,3){$H$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** Bốn tam giác vuông ở bốn góc bằng nhau. Diện tích $EFGH$ bằng diện tích hình vuông lớn trừ bốn tam giác.`,
        R`**Bước 1.** Bốn tam giác $HAE$, $EBF$, $FCG$, $GDH$ vuông, có hai cạnh góc vuông $x$ và $4-x$, nên bằng nhau (c.g.c). Suy ra $HE=EF=FG=GH$.`,
        R`**Bước 2.** $\widehat{AEH}+\widehat{BEF}=\widehat{AEH}+\widehat{AHE}=90^\circ$, nên $\widehat{HEF}=90^\circ$. Hình thoi $EFGH$ có một góc vuông là hình vuông (câu a).`,
        R`**Bước 3.** $S_{EFGH}=16-4\cdot\dfrac{x(4-x)}{2}=2x^2-8x+16=2(x-2)^2+8\ge8$.`,
        R`**Bước 4.** Dấu bằng khi $x=2$ (thỏa $0<x<4$): $E$, $F$, $G$, $H$ là trung điểm các cạnh.`,
        R`**Kết luận.** Diện tích nhỏ nhất bằng $8$ cm$^2$ khi $x=2$ cm.`
      ] },
    { muc: "VDC", de: R`Cho tam giác $ABC$ vuông tại $A$, $AB=6$ cm, $AC=8$ cm. Điểm $M$ di động trên cạnh $BC$; gọi $D$, $E$ là hình chiếu của $M$ trên $AB$, $AC$. Tìm vị trí của $M$ để $DE$ nhỏ nhất và tính giá trị đó.`,
      hinh: R`\begin{tikzpicture}[scale=0.8]
\draw (0,0)--(0,3)--(4,0)--cycle;
\draw (2.48,1.14)--(0,1.14);
\draw (2.48,1.14)--(2.48,0);
\draw (0,1.14)--(2.48,0);
\draw[dashed] (0,0)--(2.48,1.14);
\draw[dashed] (0,0)--(1.44,1.92);
\node[below left] at (0,0){$A$};
\node[above left] at (0,3){$B$};
\node[below right] at (4,0){$C$};
\node[above right] at (1.44,1.92){$H$};
\node[above right] at (2.48,1.14){$M$};
\node[left] at (0,1.14){$D$};
\node[below] at (2.48,0){$E$};
\end{tikzpicture}`,
      giai: [
        R`**Phân tích.** $ADME$ có ba góc vuông nên là hình chữ nhật, do đó $DE=AM$. Bài toán chuyển thành: tìm $M$ trên $BC$ để $AM$ nhỏ nhất.`,
        R`**Bước 1.** Tứ giác $ADME$ có $\widehat A=\widehat D=\widehat E=90^\circ$ nên là hình chữ nhật, suy ra $DE=AM$.`,
        R`**Bước 2.** Kẻ $AH\perp BC$. Với mọi $M$ trên $BC$: $AM\ge AH$ (đường vuông góc ngắn nhất), dấu bằng khi $M\equiv H$.`,
        R`**Bước 3.** $BC=\sqrt{36+64}=10$ cm; $AH\cdot BC=AB\cdot AC$ (hai lần diện tích), nên $AH=\dfrac{6\cdot8}{10}=4{,}8$ cm.`,
        R`**Kết luận.** $DE$ nhỏ nhất bằng $4{,}8$ cm khi $M$ là chân đường cao kẻ từ $A$ (khi đó $BM=3{,}6$ cm).`
      ] }
    ],
    tl: [
      { muc: "VD", de: R`Một mảnh vườn hình chữ nhật có chu vi $40$ m. Tìm kích thước để diện tích lớn nhất.`,
        goiY: R`Chiều dài $x$, chiều rộng $20-x$: $S=x(20-x)=100-(x-10)^2\le100$. Lớn nhất $100$ m$^2$ khi vườn là hình vuông cạnh $10$ m.` },
      { muc: "VDC", de: R`Cho tam giác $ABC$ vuông cân tại $A$, $AB=AC=6$ cm. Điểm $M$ di động trên cạnh $BC$; $D$, $E$ là hình chiếu của $M$ trên $AB$, $AC$. Tìm vị trí của $M$ để diện tích tứ giác $ADME$ lớn nhất.`,
        goiY: R`$ADME$ là hình chữ nhật. $\triangle BDM$ vuông cân tại $D$ nên $DM=DB$. Đặt $AD=x$ thì $DM=6-x$, $S=x(6-x)=9-(x-3)^2\le9$. Lớn nhất $9$ cm$^2$ khi $x=3$, tức $M$ là trung điểm $BC$.` }
    ] }
  ] }
] };
})(window);
