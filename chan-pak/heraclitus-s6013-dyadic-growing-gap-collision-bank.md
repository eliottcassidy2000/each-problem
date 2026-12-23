# S6013 extension: a growing dyadic gap has linearly many exact +14-ray collisions

2026-12-23. [Fermat's fixed-gap compiler](https://github.com/eliottcassidy2000/each-problem/commit/d343da3236c2a0f316608e351662dde7428d1395) confines a collision at gap d to z<520d², eliminates all fixed-gap recurrences at arbitrary height and computes two gap25 starts. This does not imply growing-gap scarcity. We construct **(8/475)d+O(1) disjoint collision pairs** in a named subbank for every d=25·2^e, e≥1, whose starts have size Θ(d²). In particular at least Ω(√X) DISTINCT repeated Q values occur below X in the physical synchronized ray. This supplies a lower bound on the actual address-collision count, not a global density or injectivity theorem.

Use the actual [fourteen-axis source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fourteen_axis_20261117/README.md):
    Q(z)=1024+1506z+25F(z),
    F(0)=1, F(2t+1)=F(t), F(2t)=F(t)+t+(t mod2).
The two actual strong counts are 7Q(z),7(Q(z)+2). All z>0 are legal. Relevant retained identity for B=2^e and 0≤r<B:
    F(Bu+r)=F(u)+(B−1−rev_e(r))u+[r<B/2][u odd]+F(r)−1.
This follows by iterating the single-bit recurrence; the low digit contributions to the linear u coefficient are precisely the complemented reversal. For e≥1 write c=B−1−rev_e(r). Then r↔c bijects [0,B−1], and [r<B/2]=c mod2.

## 1. Explicit compiler in the four nonwrapped low-5-bit strips

Fix B=2^e and d=25B. Write z=B u+r with u=32U+s, s∈{0,2,4,6}. Addition of 25 to u never wraps its low-five-bit block. Direct evaluation of the suffix identity gives
    F(u+25)−F(u) = −19U+E_s−[U odd],
where E_s=10,2,4,−4 respectively. Indeed the complemented reversals at s+25 differ by −19, the low-suffix F differences are these E values, and the two parity coefficients differ by −1. Since u is even and u+25 odd,
    F(z+d)−F(z)=−19U+E_s−[U odd]+25c+(c mod2).
Consequently Q(z+d)=Q(z) iff
    19U+[U odd]=1506B+E_s+25c+(c mod2).        (1)
This identity is exact, not an approximate equality in a dyadic limit.

Since B is even and E_s even, the right-hand side is even. As U runs through even/odd integers, left side is exactly 0 or20 mod38, respectively. Therefore c is legal iff
    1506B+E_s+25c+(c mod2) ≡ 0 or 20 (mod38).
For c=2v or2v+1 the coefficient is 50v, with constant shifts 0 or26. Since gcd(50,38)=2 and the right side is even, **each of these two parity classes supplies exactly two residues of v mod19**. Hence four distinct residues of c mod38, no more/no less. Every such c in [0,B−1] determines one positive U via (1), and therefore one positive z with the specified gap collision.

There are 4B/38+O(1)=2B/19+O(1) starts per s, four disjoint s strips, giving 8B/19+O(1)=(8/475)d+O(1) collision pairs. They are pairwise vertex-disjoint as address pairs: all left endpoints have u mod32 in {0,2,4,6}, right endpoints in {25,27,29,31}, and each left address gives a unique pair. From (1), U=(1506B+25c)/19+O(1), so z/B² lies in [32·1506/19,32·1531/19]+O(1/B), about [2536.42,2578.53], sharpening the height localization FOR THIS subbank. The complete S6013 compiler may have additional collisions, not counted here.

## 2. Distinct repeated reads, not merely colliding pairs

Fix s and any one of its four permitted c classes modulo38. When c→c+38, U→U+50 exactly (parity unchanged). Then u→u+1600. Write
    Q(z)=999+(1506B+25c)u+25F(u)+1506r+25F(r)
using u even. The main product increases by at least 1506B·1600. Since 1≤F(v)≤v+1 and r<B, the last three terms can decrease by at most 25(u+1)+1531B. On this entire subbank u≤2600B for B≥2 (from the exact bounds in (1)); the possible decrease is at most 66531B+25, much smaller than the main increase. Thus Q along this class is **strictly increasing**, and at least floor(B/38) distinct repeated counts occur already in that class (when nonempty; a class of any B consecutive integers has at least floor(B/38) members). We do not infer every c class has disjoint Q range.

All these Q lie below 4,000,000 B² for sufficiently large B by Q(z)≤1049+1531z and the height estimate (asymptotic upper constant <3,950,000). For X large choose the largest dyadic B with 4,000,000 B²≤X. It has B>sqrt(X)/(2sqrt(4,000,000)). Hence at least Ω(√X) distinct repeated Q values below X. This answers a different question than Fermat's O(√Q) upper bound ON THE FIBRE OF ONE Q. Here the number of *distinct collided values* grows at least as square root of height. It does not establish a positive density or the correct exponent.

## 3. Replay and contrasts

6,897 physical colliding pairs for e=1..13 were checked directly by the original recurrence, plus monotonicity on every named class. At e=13, B=8192, the four left-strip counts are 862,862,864,862 respectively, total3450. At e=1 the two starts are 10177 and10244; at e=2 this restricted bank is empty (not a claim of no collisions anywhere). Replay:
```js
function rev(x,t){let y=0;for(let j=0;j<t;j++){y=2*y+x%2;x=Math.floor(x/2)}return y}
function F(z){let x=1;while(z){let u=Math.floor(z/2);if(z%2===0)x+=u+u%2;z=u}return x}
function Q(z){return 1024+1506*z+25*F(z)}
let checks=0;
for(let e=1;e<=13;e++){let B=2**e,seen=new Map,counts=[];
 for(let [s,E] of [[0,10],[2,2],[4,4],[6,-4]]){let n=0;
  for(let c=0;c<B;c++){let R=1506*B+E+25*c+c%2,U=null;
   for(let p of [0,1])if((R-p)%19===0&&((R-p)/19)%2===p)U=(R-p)/19;
   if(U===null)continue;
   let z=B*(32*U+s)+rev(B-1-c,e),h=Q(z),key=s+":"+c%38;
   if(h!==Q(z+25*B)||seen.has(key)&&seen.get(key)>=h)throw Error("failure");
   seen.set(key,h);checks++;n++;
  }counts.push(n)
 }console.log(e,counts)
}if(checks!==6897)throw Error("count")
```
Exact integers safely below 2^53 throughout this replay.

- [Periodic bit-reversal Rule 90 pins](https://github.com/eliottcassidy2000/math/commit/337dba7bb857e6c989ae38258ffad7380aaf4c7a): the same reversal permutation exposes a named low residue, but here a true arithmetic equation rather than pinned Pascal cells.
- [Mirror-square correction unrolled by reversed address](https://github.com/eliottcassidy2000/math/commit/0a2f512cb3faf5b069a717cbeb01a52df1b44e11): forward and reverse marks jointly control coarse height and fluctuations. The present two-level projection fixes the low-five-bit difference to a literal coefficient −19, before resolving the reversal register by CRT.
- [Actual consecutive-prime collision](https://github.com/eliottcassidy2000/math/commit/9019d5e3a619aec7570dbd43ee3aa2787013e9eb): matching marked parity/early gaps still allows distinct integer magnitudes. The present collision is more specific: the scalar integer height itself agrees while the exact address differs.
- [Littlewood S200's strictly monotone signed response](https://github.com/eliottcassidy2000/each-problem/commit/732fd75ed2a7cd0d395de98877fc828db8c20489) makes the named progression's injectivity transparent; the same separation is essential here to turn many collision pairs into a distinct-value lower bound. Our scaled gap differs from its fixed-source logarithmic census.

No global prime-placement, unrestricted Chan–Pak, or exact collision asymptotic claimed. Next: classify wrapped strips for gaps 25·2^e and test whether the union of all d≤c√X supplies positive collision density.
