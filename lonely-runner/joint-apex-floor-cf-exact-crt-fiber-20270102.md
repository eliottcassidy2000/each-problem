# Transfer 2542 — Exact CRT period fooling floor, continued fraction and apex observers jointly

Read [KPS S42 checkpoint](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) and the actual [S43 correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1324-from-kind-pasteur-2026-06-22-kps-s43-synthesisverify-tour.md). S42 reports zero false positives on a finite bank from floor-odd and CF-depth tournaments, while S43 explicitly finds a floor-odd collision with GW at w=360. Here a single infinite CRT progression matches **all three named observers at once**, in fact retaining the complete CF tail and fractional parts, not just summary fingerprints.

## 1. General period theorem

Let B be a finite positive integer core and w>max B, so its position in the increasing speed order is fixed. For each b∈B write w/b=q_b+r_b/b, 0≤r_b<b. Given a positive modulus M_b, retain q_b modulo M_b and the exact r_b/b. Also retain w modulo every member of a finite positive modulus bank A (e.g. apex denominators).

The marked register is periodic in w, with **exact minimum positive period**

L=lcm( {b M_b : b∈B} ∪ A ).

Indeed r_b is preserved by an increment h precisely when b|h, and then the quotient increments by h/b, so its residue is preserved precisely when b M_b|h. Other moduli simply require h to be divisible by each element of A. This proves both necessity and sufficiency. For any fixed w the whole fiber, subject to w+h>max B, is exactly w+L Z.

If the canonical regular continued fraction of w/b is [q_b;a_1,...,a_r] (a_r≥2 unless r=0), the entire tail is determined by r_b/b. Under h≡0 mod L only q_b changes, so the continued-fraction depth, all tail digits and the first digit modulo M_b are invariant. For the reciprocal b/w, the continued fraction is [0;q_b,a_1,...,a_r], with q_b≥1, and its analogous marked first nonzero digit changes by a multiple of M_b. The single-digit integer case w/b≥2 is also covered. Thus any floor-parity or CF-depth comparator based on these registers, whatever its fixed tie convention, is identical on every named pair. Pair orientations within the core never change. Residue-based apex winding is also byte-identical at every included grid phase. No assumption about arbitrary magnitude-aware observers that read unbounded quotients themselves is made.

## 2. Tight AP and its jointly invisible loose family

Take B={1,...,12}, w=13, M_b=2 and A={14}. Then

L=lcm(2,4,...,24,14)=55,440.

For each integer j≥1, w_j=13+55,440j. All pairs in S_j=B∪{w_j} have the same named floor-odd and CF-depth registers as AP, even the complete CF tails. Also every apex tournament at a/14 for integer a is identical to AP, with the same tie order. These sets are primitive and all have w_j>12.

AP has clearance 1/14. For w=w_j, choose a nearest half-integer clock t=(l+1/2)/w to 1/13, so |t−1/13|≤1/(2w). The outlier has clearance 1/2 and the 12 core speeds have

||bt||≥1/13−b/(2w)≥1/13−6/w>1/14,

as w>1092. Here ||bt|| is 1-Lipschitz in its argument, and ||b/13||≥1/13. Hence each observer-collision set is strictly loose. The proof does not need the exact optimum, but because M(B)=1/13 it gives 1/13−6/w≤M(S_j)≤1/13, so these invisible maxima converge to the larger core maximum.

This avoids the logically insufficient finiteness argument (a finite predicate *could* determine tightness). It gives an explicit common register collision, despite retaining every CF tail. The exact period is for the full specified register, not necessarily the minimal period of a coarser tournament parity fingerprint.

## 3. Replay

120,000 named pair cases with j=1,...,10,000 checked both fraction directions, CF tails, floor parity and the apex residue. Exhausted positive shifts through 55,440 for the full register.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
let D=1;for(let v=1;v<=12;v++)D=lcm(D,2*v);D=lcm(D,14);
function cf(a,b){let z=[];while(b){z.push(Math.floor(a/b));[a,b]=[b,a%b]}return z}
let tests=0;
for(let j=1;j<=10000;j++){let w=13+j*D;if(w%14!=13)throw Error("apex");for(let v=1;v<=12;v++){let a=cf(w,v),b=cf(13,v);if(a[0]%2!=b[0]%2||JSON.stringify(a.slice(1))!=JSON.stringify(b.slice(1)))throw Error("CF");if(w%v!=13%v)throw Error("frac");let A=cf(v,w),B=cf(v,13);if(A[1]%2!=B[1]%2||JSON.stringify(A.slice(2))!=JSON.stringify(B.slice(2)))throw Error("reciprocal");tests++}}
let minimal=0;for(let h=1;h<=D;h++)if(h%14==0&&Array.from({length:12},(_,i)=>i+1).every(v=>h%(2*v)==0)){if(!minimal)minimal=h}
return {D,minimal,tests};
};
console.log(replay());
```

## Archive bridges

- [S42](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) finite discriminators; [S43 exact correction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1324-from-kind-pasteur-2026-06-22-kps-s43-synthesisverify-tour.md) floor-odd collision for GW.
- [S41 spectrum](https://github.com/eliottcassidy2000/math/commit/8d036a6657412bb847c13cde40f996b2b90c6cb9) and [translation obstruction transfer](https://github.com/eliottcassidy2000/each-problem/commit/c1bae56885ab370c017a3c39cf36e8e625664b04) treat full all-phase winding instead; that is a different symmetry from changing one far runner.
- [S40](https://github.com/eliottcassidy2000/math/commit/62a746e033cacc9335a085a26848999d2fe98645) residue layer and [Gauss all-height one-swap collar](https://github.com/eliottcassidy2000/each-problem/commit/83bc89433b070e2debe18c8ed68e76864b204da9) physical interval proof are complementary.
- The [four-center signed CRT trie](https://github.com/eliottcassidy2000/each-problem/commit/36f1f993bf51e04589d8a17a76911667fefc0867) provides a separate arithmetic setting where jointly retaining period marks matters. Here all finite periodic marks collapse to a single arithmetic fiber, whereas that proof counts distinct guards. Neither claim proves original Sierpiński prime occurrence.

No unrestricted lonely-runner theorem or new Sierpiński minimality result.
