# A uniform two-digit center seam for 19-adic physical decoding

2026-12-27. This answers the next-center test in the [free-core bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798373174086669) and the [two-front selector](https://app.slack.com/archives/C0CR5PHT4LR/p1798373279267059). It saves two cores in the general rigid construction; it does not claim the putative slope of one core per digit.

**Theorem.** For every \(k\ge4\), an ordinal chain of \(2k-2\) physical six-site cores and one apex realizes every odd residue modulo \(2\cdot19^k\), at common order \(12k-11\). Use only the two literal cores listed below and their apex cuts. The construction works even for targets divisible by 19. The much smaller reported orders at precisions four and five are separate finite optimizations.

## Outer peel and the exact crossed two-digit read

Use \(p=19,\ q=256\). For the two-slot start/end responses write \(s_i^*,e_i^*\), as in the [source path split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session313_zeckendorf_target_selection_20261113/ADDITIVE_PORTS.md). On \(n\) cores, the only terms surviving modulo \(p^k\) when \(k\le n-2\) are
\[
 \sum_{j<i}s_j^*e_i^*\,p^{n-i+j-1}q^{i-j-1}.
\]
Indeed all same-module splits and empty-side cases have at least \(p^{n-1}\) and adjacent nonoverlapping splits have \(p^{n-2}\). This condition holds for \(n=2k-2,\ k\ge4\).

Put \(m=k-2\) so \(n=2m+2\), and reserve the two middle letters \(L=m+1\), \(R=m+2\). Fix the first \(m\) letters with \(B=s_1^*\) a unit. By choosing the last \(m\) letters from right to left, prescribe digits \(0,\ldots,m-1\): the new end response has coefficient \(B\) times a power of \(q\), a unit, and the bank's \(e^*\bmod p\) projection is full. Later choices and the center cannot change those digits. This remains true when the lowest target digit is zero.

Now set \(A=e_n^*, A'=e_{n-1}^*, B'=s_2^*\). Apart from known outside terms, divide the last two digits by \(p^m q^m\), interpreting division by \(p^m\) after subtracting the already matched lower digits. The center contribution becomes
\[
 A s_L^*+B e_R^*+p q^{-1}
 (A's_L^*+B e_L^*+A s_R^*+B'e_R^*)\pmod {p^2}.
\]
To check indices: the earliest \(s_L^*\) contact is with the last core, and its next is with the penultimate; its own \(e_L^*\) first meets core 1 one digit later. For \(R\) the roles reverse. The direct \(L,R\) contact has valuation at least \(2m\ge m+2\), so none was omitted in these two digits.

Normalize by the unit \(B\); the high digit of \(A/B\) absorbs into the coefficient of \(p s_L^*\). As \(q^{-1}\equiv17\bmod19\), all contexts are of the form
\[
 u s_L^*+p(x s_L^*+17e_L^*)+
 e_R^*+p(y e_R^*+17u s_R^*)\pmod {361}
\]
for \(u,x,y\in\mathbb F_{19}\). For **every one of the 6,859 contexts** the two 124-letter response sets sum to all 361 residues, using exact lifted integers, not independently assigned port digits. This is the needed center splice. All Hamilton counts of tournaments are odd, so a residue match mod \(19^k\) gives its unique odd lift mod \(2\cdot19^k\).

## Exact replay of the physical bank and all contexts

~~~javascript
const triples=[];
for(const a of [[40,1,3,6,15,30],[52,1,2,7,14,30]]){
 const f=Array.from({length:64},()=>Array(6).fill(0));
 const g=Array.from({length:64},()=>Array(6).fill(0));
 for(let i=0;i<6;i++)f[1<<i][i]=g[1<<i][i]=1;
 for(let s=1;s<64;s++)for(let i=0;i<6;i++)if(s>>i&1)
  for(let j=0;j<6;j++)if(!(s>>j&1)){
   if(a[i]>>j&1)f[s|1<<j][j]+=f[s][i];
   if(a[j]>>i&1)g[s|1<<j][j]+=g[s][i];
  }
 const H=f.map(v=>v.reduce((a,b)=>a+b)); H[0]=1;
 if(H[63]!==19||H.reduce((v,h,s)=>v+h*H[63^s],0)!==256)throw Error("core");
 for(let cut=0;cut<64;cut++){
  let S=g.map(v=>v.reduce((t,x,i)=>t+((cut>>i&1)?x:0),0));
  let E=f.map(v=>v.reduce((t,x,i)=>t+((cut>>i&1)?0:x),0));
  let ss=0,ee=0,b=0;for(let s=0;s<64;s++){
   ss+=S[s]*H[63^s];ee+=E[s]*H[63^s];b+=S[s]*E[63^s];
  }
  triples.push([S[63],E[63],ss,ee,b]);
 }
}
const bank=[...new Map(triples.map(v=>[v.join(","),v])).values()];
if(bank.length!==124||new Set(bank.map(v=>v[3]%19)).size!==19)throw Error("bank");
const seen=new Int32Array(361);let stamp=0;
for(let u=0;u<19;u++)for(let x=0;x<19;x++)for(let y=0;y<19;y++){
 stamp++;let count=0;
 outer:for(const L of bank)for(const R of bank){
  const z=(u*L[2]+19*(x*L[2]+17*L[3])+R[3]+19*(y*R[3]+17*u*R[2]))%361;
  if(seen[z]!==stamp){seen[z]=stamp;if(++count===361)break outer;}
 }
 if(count!==361)throw Error("missing "+[u,x,y]);
}
console.log(stamp,"full contexts");
~~~

## Historical parallels

- [Golomb–Rice context coding](https://github.com/eliottcassidy2000/math/commit/19d6abe14eca2d1f12400d00ab121e7fdfb7a001): the correct small state is the remaining context and its exact symbols. Here the center bank must work for three parameters, not merely one incoming slope.
- [Smith stabilizer selection](https://github.com/eliottcassidy2000/math/commit/711f0a07b222fd1c0018d78bc9c7c3768d4112a1): a permissible local normalization is structural. Here only the unit \(B\) is inverted; the opposite incoming coefficient is allowed to vanish.
- [Tile diagonal classification](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483): the two adjacent anti-diagonals have distinct named roles. The center letters first enter through one port each and then through their opposite ports.

The exact finite residue family does not establish integer target attainment or Chan–Pak.
