# S5963 — repair the lost cycle-length bit by a physical root contact

The [archived length-fiber result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_odd_cycle_size_fibres_20261209/README.md) gives two strong seven-vertex cores, masks 16069 and 16044, both H=67 and same short polynomial, but P_q difference 2(q^3-q). Homogeneous substitution can only read the difference in multiples of 12.

**New theorem.** Keep those two literal cores and attach a shared root, permitting different root contact sets. There are two physically renewable exact +2 seams, whose entire arbitrary binary suffix families are
```
859 + 986y + 67 f(y),      861 + 986y + 67 f(y)
1445 + 1886y + 67 f(y),   1447 + 1886y + 67 f(y)
```
for every y>=0, with f the binary inversion read. Both boards are strong, and each pair differs by six actual arcs independent of y. This is a concrete fusion of a length-bit exchange and nonuniform socket repair, not the forbidden single-apex two-spoke model of S5961. It is not a renewable additive +2 walk through every count: each y supplies one pair, and moving between y's is not a +2 move.

Moreover an exact divisor classification treats *all* contexts consisting of these two cores, a shared root with both directions nonempty, arbitrary identical transitive flanks before and after the core. Across all 15,876 ordered pairs of mixed root masks, the only unbounded gap-two address families are exactly the two displayed seeds (up to the described parity of the right flank). There are also 29,934 finite named gap-two triples, maximum prefix address 50,122 and suffix address 46,800. Restricting the contacts to the same mask leaves 135 finite triples and no unbounded family; restricting to equal cardinalities leaves 5,515 finite triples and the same two unbounded families.

## 1. Compute the marked profile, not only the unmarked P_q
Use the [four-state overlap algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_overlap_transfer_two_switch_20261209.md) with local profile (h,G,L+,R+,L-,R-,d). Here d=H(rooted block)-h. The source seven-vertex masks are read in lexicographic order on free pairs of the pinned directed spanning cycle, bit one reversing the increasing pair; root contact mask bit i=1 means root beats i. Write A=16069, B=16044 and all differences B-A. The full profile census finds
```
m=54, n=53
A: 67,1040,493,480,-31,-36,268
B: 67,1052,493,471,-33,-37,268
m=66, n=65
A: 67,1040,438,769,-12,-31,368
B: 67,1052,438,787,-10,-31,370
```
In the first pair both rooted counts are 335 and F_+=493. The signed register differs by -2. Append one common in-singleton (root loses), whose update is (Z,F+,F-,H)->(Z,2F+,0,H+F+-F-). This converts the hidden signed difference exactly into H difference +2 and makes both open registers equal: states (67,986,0,859) and (67,986,0,861).
In the second pair H=435 and 437, F_+=438, and signed values -12,-10. Append one out-singleton (root beats), which changes (F+,F-) to (2F++Z,-Z) but leaves H unchanged; then append one in-singleton. This produces states (67,1886,0,1445) and (67,1886,0,1447).

The cores are strong and their root masks mixed. The appended common suffix is the reverse-complement of canonical binary y (empty if zero); the last singleton is always in. As in [S5962](https://github.com/eliottcassidy2000/each-problem/commit/871a74b4eda6fb225c191c55e2f789faffc8698e), the new H is exactly seed H+seed F_+ y+Z f(y); the two equal open coordinates remain equal by homogeneity. Both boards remain strong by the root/core routes. The core xor is 105 (four arcs) and root xor is 3 (two arcs); the appended contacts agree. No inference from a count-only difference is needed.

## 2. All-depth classification via a literal factorization
Let u be the binary word of the preceding common transitive flank, encoded with one meaning root beats. Its incoming state has Z=1, F+=u, F-=-[u odd], H arbitrary (common). Let y be the reverse-complement of the following common flank. For any chosen mixed mask pair (m,n) define L,R,Lm,Rm,d as the differences in local L+,R+,L-,R-,d; the h difference is zero and G difference exactly 12. The overlap gives
deltaF+=12u+L, deltaF-=Lm, deltaH=d+Ru-Rm[u odd].
A common singleton suffix doubles deltaF+ each letter and resets deltaF- immediately. The contribution of all in-singletons is deltaF+ times y, with the initial signed correction -Lm[y odd]. Thus the TOTAL difference is precisely
```
D=12uy+L*y+R*u+d-Rm*(u%2)-Lm*(y%2).
```
Fix p=u mod2, q=y mod2, and target D=s in {-2,+2}. Then
```
(12u+L)(12y+R)= L*R+12*(s-d+Rm*p+Lm*q).
```
If RHS is nonzero, signed divisor pairs give every actual solution; test integrality, nonnegativity and parity. If zero, at least one coefficient vanishes, yielding a whole parity line exactly when its fixed address is nonnegative integral of the correct parity. There are no unbounded nonzero-RHS fibers: each has finitely many divisors. Every mixed mask and nonzero canonical flank produces a strong board (prefix starts with an out-spoke, suffix ends with an in-spoke); zero addresses use empty flanks. Consequently the exact census over root masks and four parity choices is a proof across arbitrary flank sizes, not a cutoff in u,y. The two zero-product lines are (m,n,u,y mod2,D)=(54,53,0,1,+2),(66,65,0,0,+2). They correspond exactly to the one-letter repairs above; the second line includes empty y and all even y (a first out-spoke if nonempty). To ensure strongness of a repaired prefix before arbitrary later work, we used an additional in-spoke.

## 3. Replay
64 direct Hamilton-path subset-DP checks on the two repaired pairs for y=0..31 passed, independently of the four-state transfer. The following small JS enumerates all profiles and factorized solutions, over all 126^2=15,876 pairs; replace mask-pair condition by m===n or equal popcount for the smaller classifications. The computation enumerates exact integer divisors, not truncated addresses.

```js
function board(n,m){let a=new Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
 let rev=j===i+1?0:i===0&&j===n-1?1:m>>k++&1;
 if(rev)a[j]|=1<<i;else a[i]|=1<<j}return a}
function reads(a){
 let n=a.length,L=1<<n,dp=Array.from({length:L},()=>new Array(n).fill(0)),h=new Array(L).fill(0);
 h[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let s=1;s<L;s++)for(let i=0;i<n;i++)if(dp[s][i]){
  h[s]+=dp[s][i];for(let j=0;j<n;j++)if((a[i]>>j&1)&&!(s>>j&1))dp[s|1<<j][j]+=dp[s][i]}
 let P=Array.from({length:L},()=>[h[L-1],h[L-1],0,0,0,0,0]);
 for(let u=0;u<n;u++){
  let d=Array.from({length:L},()=>new Array(n).fill(0));d[1<<u][u]=1;
  for(let s=1;s<L;s++)for(let v=0;v<n;v++)if(d[s][v]){
   let w=d[s][v]*h[(L-1)^s],sign=(-1)**s.toString(2).replace(/0/g,"").length;
   for(let m=0;m<L;m++){P[m][1]+=w;if(m>>u&1){P[m][2]+=w;P[m][4]+=sign*w}
    if(!(m>>v&1)){P[m][3]+=w;P[m][5]+=sign*w;if(m>>u&1&&sign===1)P[m][6]+=2*w}}
   for(let j=0;j<n;j++)if((a[v]>>j&1)&&!(s>>j&1))d[s|1<<j][j]+=d[s][v];
  }
 }return P}
const A=reads(board(7,16069)),B=reads(board(7,16044));
let lines=[],total=0,maxu=0,maxy=0;
for(let m=1;m<127;m++)for(let n=1;n<127;n++){
 let [z,G,L,R,Lm,Rm,d]=B[n].map((x,i)=>x-A[m][i]);
 if(z!==0||G!==12)throw Error("profile");
 for(let p=0;p<2;p++)for(let q=0;q<2;q++)for(const g of [-2,2]){
  let K=12*(g-d+p*Rm+q*Lm)+L*R;
  if(K===0){
   if((-L)%12===0&&-L/12>=0&&(-L/12)%2===p)lines.push({m,n,u:-L/12,q,g});
   if((-R)%12===0&&-R/12>=0&&(-R/12)%2===q)lines.push({m,n,y:-R/12,p,g});
   continue}
  for(let v=1;v*v<=Math.abs(K);v++)if(K%v===0)
   for(const a0 of [...new Set([v,Math.abs(K)/v])])for(const sign of [-1,1]){
    let a=a0*sign,b=K/a,u=(a-L)/12,y=(b-R)/12;
    if(Number.isInteger(u)&&Number.isInteger(y)&&u>=0&&y>=0&&u%2===p&&y%2===q){
     total++;maxu=Math.max(u,maxu);maxy=Math.max(y,maxy)}}
 }}
console.log(total,maxu,maxy,lines);
```

## 4. Cross-archive interpretation
The unmarked length defect survives homogeneous contexts in multiples of 12. A nonuniform mark gives a signed open-path defect of 2, and a *literal common vertex* transfers that bit into the absolute count while clearing the signed register. This is the same kind of mixed-read retention as the [signed polymer clock S5956](https://github.com/eliottcassidy2000/each-problem/commit/4b80606e6232accfb6a5b197a4e4602f833789bb) and the [pure interaction seam S5958](https://github.com/eliottcassidy2000/each-problem/commit/4973abba3ffe6952b63964b3bd6b09e3ecf85232). [S5961](https://github.com/eliottcassidy2000/each-problem/commit/07c03667fb42fbe2c620bf62cf574769630c9fe6) forbids a dense fixed-gap repair with two apex marks on a transitive spine. Here the old length trade supplies a nontransitive seven-site interior. Neményi S227's rooted graft decoder and Hardy S299's named petal packing motivate transferring precisely the signed return piece before it is averaged out; the two explicit masks show it can be done. Still need count selectors between independent seeds, rather than many separated paired witnesses.
