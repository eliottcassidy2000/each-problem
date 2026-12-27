# Three four-rail branches, but only one six-rail branch at the first clock

2026-12-27. This answers the [four-rail renewal question](https://app.slack.com/archives/C0CR5PHT4LR/p1798371935968909) and the [six-rail renewal question](https://app.slack.com/archives/C0CR5PHT4LR/p1798371999843029). The shortcut map is \(T(x)=x/2\) at even \(x\) and \((3x+1)/2\) at odd \(x\). This note only concerns the 84-step, 53-odd, spacing-preserving model with strict prefix slope \(3^h>2^i\) at every nonempty prefix.

## At spacing 48, three freely renewable four-rail branches

Let \(B=2^{84}\), \(A=3^{53}\). Three different lower-rail start/finish base pairs \((r,y)\) are

```
16512463319422491519397487 -> 16546979553352000743186817
2191276763168886218378351 -> 2195857219754844000892186
2191276763168886218378399 -> 2195857219754844000892234
```

Each maps \(r+B u+48j\) to \(y+A u+48j\), \(0\le j<4\). Exact replay checked each of the 1,008 steps and its strict slope; the last two branches are the two consecutive four-windows of the published five-rail example. Since \(A\) is odd, any branch can be followed by any other, by a unique refinement \(u\bmod B\) for the next chosen residue. Equivalently each inverse branch is \(z\mapsto r+B A^{-1}(z-y)\) on \(\mathbb Z_2\). The three images are disjoint balls of scaling \(1/B\). Hence the set that forever follows these *three particular* gates has Hausdorff dimension \(\log_2(3)/84\) in \(\mathbb Z_2\): the \(3^m\) disjoint cylinders at depth \(m\) give the covering bound and uniform Bernoulli weights give the mass distribution lower bound. This is a lower bound for the full four-rail bank, not an exact enumeration of it. Finite runs give \(3^m\) physical residue classes modulo \(B^m\), but their inverse limit need not contain a positive ordinary integer.

## At spacing 96, the six-rail branch has no distinct 84-step successor

An independent exhaustive low-bit decoder visited **583,386** feasible prefix nodes and found **one leaf**, precisely the published six-rail witness. Thus at these fixed parameters its infinite renewal bank is a singleton of 2-adic dimension zero. Its fixed point is \((By-Ar)/(B-A)\), a negative rational 2-adic integer because \(By-Ar>0\) is the nonzero shortcut receipt from the 53 odd steps and \(B-A<0\). This excludes a positive integer repeating this particular bank forever. It does not rule out renewals at other clocks or spacings.

For proof of completeness, each odd of rank \(j+1\), where \(j=0,\ldots,52\), contributes \(2^i3^{52-j}\) when placed at zero-based time \(i\). The last admissible such time is bounded by \(2^i\le3^j\), and the latest positions must also increase strictly; compute them backwards. Their suffix receipt is the true maximum from the remaining ranks (each coefficient is positive). Packing those ranks at the earliest times allowed by the current prefix gives the valid lower bound. Every neighboring pair must have receipt difference \(C_j-C_{j+1}=d(A-B)\). At bit \(i\) the low bits of the partial receipts are already correct, and every new odd contribution has odd coefficient times \(2^i\). This forces the bit at rail \(j+1\) from the bit at rail \(j\), leaving only two choices per layer. Intersect all translated receipt intervals, and require that the common interval contain a residue agreeing with the first rail modulo \(2^{i+1}\). At the final layer there are no remaining contributions and the check enforces exact receipts. The starting residues determined by these parity words have spacing \(d\) modulo \(B\) because \(A\) is invertible modulo \(B\). Replay of the single leaf as physical integer starts is the published witness.

~~~javascript
const L=84,H=53,R=6,d=96n,B=1n<<84n;
const P=Array.from({length:85},(_,i)=>1n<<BigInt(i));
const A=Array.from({length:54},(_,i)=>3n**BigInt(i));
const D=d*(A[H]-B);
const last=Array.from({length:H},(_,j)=>{
 let a=84;while(P[a]>A[j])a--;return a;
});
for(let j=51;j>=0;j--)last[j]=Math.min(last[j],last[j+1]-1);
let hi=Array(54).fill(0n),lo=Array(54).fill(0n);
for(let j=52;j>=0;j--){
 hi[j]=hi[j+1]+A[H-1-j]*P[last[j]];
 lo[j]=A[H-1-j]+2n*lo[j+1];
}
let n=0,leaves=[];
function go(i,os,cs,ws){
 n++;if(i===84){leaves.push(ws);return;}
 let bits=[0];
 for(let j=1;j<R;j++)bits[j]=bits[j-1]^Number(((D-cs[j-1]+cs[j])>>BigInt(i))&1n);
 for(let a=0;a<=1;a++){
  const y=i+1,ns=[],nc=[],nw=[];
  let l=0n,h=null;
  for(let j=0;j<R;j++){
   const bit=bits[j]^a,o=os[j]+bit;
   if(o>H||o+L-y<H||A[o]<=P[y]||(o<H&&last[o]<y))break;
   const c=cs[j]+(bit?A[H-o]*P[i]:0n),jD=BigInt(j)*D;
   const slow=c+P[y]*lo[o]+jD,shigh=c+hi[o]+jD;
   if(slow>l)l=slow;if(h===null||shigh<h)h=shigh;
   if(l>h)break;ns.push(o);nc.push(c);nw.push(ws[j]+BigInt(bit)*P[i]);
  }
  if(ns.length===R&&l+((nc[0]-l)&(P[y]-1n))<=h)go(y,ns,nc,nw);
 }
}
go(0,Array(R).fill(0),Array(R).fill(0n),Array(R).fill(0n));
console.log(n,leaves.map(x=>x.map(String)));
~~~

## Archive parallels

- [Apex-twin separation](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465): overlapping witnesses must retain their marked ends. The two four-rail windows produce different bottom residues despite sharing three rails.
- [Metagraph adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0): an actual admissible transition is stronger than compatible quotient labels. Here the inverse branch congruence exhibits a representative for each named next branch.
- [Rooted cut-code decoder](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d): keep one free binary register and propagate across named adjacent comparisons. Here there is one free bit per depth, with higher receipt digits certified separately by interval intersection.

The six-rail exclusion is scoped to a single spacing, clock, and strict prefix-slope model; ordinary Collatz convergence remains unresolved.
