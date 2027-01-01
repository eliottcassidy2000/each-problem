# Clearing the (41,65) wave with two ternary digits and a first-entry clock

Use the [eight-template theorem](https://github.com/eliottcassidy2000/each-problem/commit/78696ecfeffd5dc2866b5b8ecc97d4fa88078170), [last-visit transfer](https://github.com/eliottcassidy2000/each-problem/commit/58cde9ff494c997192dc5d072b9c5c9176d3954a), and [near-rival question](https://github.com/eliottcassidy2000/each-problem/commit/e7a7d73da96682b9c86a083ed2fdf1312defb720). The odd map is $U(x)=(3x+1)/2^{v_2(3x+1)}$. A unit is a positive odd integer prime to 3.

**Theorem.** For every sufficiently large $X$, among $z\in[X,2X)$ with $z\equiv1\bmod6$, more than **11.20 per million** have both least unit ancestors $x<z$ and $x+4<z+4$, respectively, with every other unit start on either side exceeding **1.01364** times the corresponding minimum. The same bound holds uniformly after imposing **any one odd residue class modulo $2^{H+1}$**, $0\le H\le0.03\log_2 X$. 

In particular one can prescribe any $H$ shortcut parity letters starting odd on the left (the right letters are induced by the same class), or any compatible two-shore prescription of this length. For the condition of $H$ successive valuation-one odd steps on the left take $z=-1\bmod 2^{H+1}$. One cannot demand the same on both sides when $H\ge2$ since $2^{H+1}\nmid4$. The record is at the **original targets**, not a statement of continued optimality after moving those targets. This is not orbit convergence. The all-eight result is about retaining high density, not maximizing the margin on one template.

## The two savings

Set $\alpha=101364/100000$. In each source row $(r,L,C)$ the two designated slopes are $G=3^r/2^L>\alpha$; the gain-maximizing sets used in its lower bounds have no other equal-gain word. Discard any positive-gain word (gain $>1$) on either shore with total clock $\ge1000$. Conditional on the pair-unit population this costs less than $6\cdot2^{-50}/(1-2^{-1/20})<2\cdot10^{-13}$ in ternary Haar measure.

Discard next any rival with $1<G/g'\le\alpha$. Through $r$ returns no clock pair has such a ratio, verified below (clocks above $L+1$ are automatically too large). After reversing $r$ returns the two pooled shift lists have sites $y=2^d x+a$ for $d\ge0$. As in the source, $d<0$ cannot give a unit continuation. The bound for the pooled list is $2+r2^d/3$ from width and parity. After $j$ further returns with cumulative clock $h-d$, the gain ratio is $2^h/3^j$. Any word and compatible shift cost at most $2/3^j$ conditional on $x=1\bmod3$, by the final two unit lifts. No conditioning probability is divided out below.

1. **Stop at first entry.** Discard paths below ratio one: those are already excluded by optimality and every intermediate inverse site must be a unit to continue. Equality for $j>0$ is impossible. Charge paths entering $(1,\alpha]$ once and never extend them. This is a ballot restriction on competitor prefixes, not a ballot assumption on an actual trajectory. At each $j$ only $h=\lceil j\log_2 3\rceil$ can be charged. The next counts at $h$ are prefix sums of counts at all smaller clocks since exponents are positive.
2. **Read two letters together.** Any winner already has $x=1\bmod9$: otherwise $(2x+7)/3$ is a smaller unit predecessor of $x+4$ improving its gain. Thus for $d\le13$ we know $y$ mod 9. At the first further exponent $b$, $2^b y$ must be 4 or 7 mod 9 for a further continuation; 4 forces the next exponent even, 7 odd. Exclude first-step ratios below one. No one-step near ratio exists since $4/3>\alpha$. Insert the surviving first steps into **two parity-specific prefix sums** feeding depth two, then continue on the ordinary clock grid. For $d>13$ retain the unrestricted width bound. In particular we do not multiply two independent estimates for the same trits.

All eight added costs in source row order, rounded upward per wave and summed, in units of $10^{-15}$:
~~~
428823930534 439295810109 455088244333 458428258047
464899437243 453552688730 448626901851 466274670929
~~~
Including the $(41,65)$ wave thus costs less than 0.000467 on **each** cylinder. Weighted by $3^{-r}$ and subtracted from the original lower fractions, the combined bound exceeds 11.2049 per million before the long-clock debit.

## Why the moving dyadic condition is allowed

The last-visit proof works on a shell and holds uniformly for our conditioning. For shortcut length $k=\lfloor\log_2 X\rfloor$, all longer histories from smaller sites cost $O(X^{-0.034})$ proportion before the dyadic conditioning, by the same image estimate with interval up to $2X+4$. Divide by the relative size $\asymp2^{-H}$ to see the error still vanishes. For the truncated gain-$>1$ register, the $O(2^{.95k})$ translated ternary balls remain laminar; on **each** dyadic class the single-ball count error is still at most one by CRT. The frequency error is $O(2^{.95k+H}/X)$, and the omitted Haar tail is unchanged. Thus the selected event transfers uniformly.

Physical rivals of gain at most one with clock below $k$ have start at least the target minus $(3/2)^k$, by the shortcut intercept bound. This exceeds $\alpha$ times the designated start eventually, since all eight $G>\alpha$ strictly. Longer smaller starts have already been removed; the remaining gain-$>1$ competitors have clock below 1000, so the finitely many strict slope inequalities dominate all affine offsets uniformly. Finally $\alpha$ times either winner is below its target. This proves the height conclusion.

## Exact JS replay

For large $d$ the initial count is scaled by three to keep integral width bounds. All clock powers and charges use BigInt. The shallow shift offsets are checked safe integers. The two cumulative arrays in the special second step are indexed by the parity of the **total** required clock. No later wave can enter below clock 1000 after the loop terminates.

~~~js
function replay(){
let num=101364,den=100000,N=1000;
let rows=[[9,14,34447,1690],[11,17,387815,1710],[11,17,395015,1675],[12,19,987797,1668],[13,20,3803935,1663],[13,20,3967519,1705],[13,20,4114975,1706],[13,20,4235071,1670]],K=N, D=13,n=BigInt(num),v=BigInt(den)
let p3=Array.from({length:700},(_,j)=>3n**BigInt(j)),p2=Array.from({length:K+15},(_,j)=>2n**BigInt(j)),out=[]
for(let [r,L,C,low] of rows){
 let cnt=Array.from({length:D+1},()=>Array(9).fill(0)),sh=false
 for(let c of [C,C+4*2**L]){
 function rec(i,h,A){
 if(i===r){let d=h-L;if(!Number.isSafeInteger(A))throw Error('offset');if(d>=0&&d<=D){let a=(2**d*c-A)/3**r;if(!Number.isSafeInteger(a))throw Error();cnt[d][((2**d+a)%9+9)%9]++}return}
 let z=Number((p2[h]*BigInt(c)-p2[L]*BigInt(A))/p3[i]%3n)
 if(!Number.isSafeInteger(A)||(p2[h]*BigInt(c)-p2[L]*BigInt(A))%p3[i]!==0n)throw Error('prefix')
 if(z%3===0)return
 for(let b=((z*(-1)**L%3+3)%3==2?1:2);b<=L+D-h-(r-i)+1;b+=2)rec(i+1,h+b,2**b*A+3**i)}
 rec(0,0,0)}
 if(4n*v<=3n*n)throw Error("early")
 for(let i=0;i<=r;i++)for(let h=i;h<=L+1;h++)if(p2[h]*p3[r]>p3[i]*p2[L]&&p2[h]*p3[r]*v<=p3[i]*p2[L]*n)sh=true
 if(sh) throw Error("short")
 let dp=Array(K).fill(0n),extra=[Array(K).fill(0n),Array(K).fill(0n)]
 for(let d=0;d<K;d++) if(d>D)dp[d]=6n+BigInt(r)*p2[d]
 let charge=0n
 for(let j=1;j<700;j++){
  let m=p3[j].toString(2).length
  if(m+L>=K)break
  if(j===2){
  for(let d=0;d<=D;d++)for(let b=1;b<K-L-d;b++){
    if(v*p2[d+b]<=n*3n)continue;
    let b0=Number(p2[b]%9n)
    for(let y=1;y<9;y++){
      let c=b0*y%9
      if(c===4||c===7)extra[(d+b+(c===7?1:0))%2][d+b]+=3n*BigInt(cnt[d][y])
    }
  }}
  let sum=0n,pos=[0n,0n]
  for(let h=0;h<K-L;h++){
   let b=dp[h];let next=sum+pos[h%2]
   if(h<m){dp[h]=0n}else if(h==m&&v*p2[h]<=n*p3[j]){
     let q=(2n*next*10n**15n+3n*p3[j]-1n)/(3n*p3[j])
     charge+=q;dp[h]=0n
   }else dp[h]=next
   if(j===2){pos[0]+=extra[0][h];pos[1]+=extra[1][h]}
   sum+=b
  }
 }
 out.push([r,C,charge,low])
}
let net=0n
for(let [r,c,t,l] of out)net+=(BigInt(l)*10n**11n-t)*p3[13-r]
if(net<=(11200000000n+200n)*p3[13])throw Error("margin")
return out.map(([r,c,t])=>[r,c,String(t)])
}
console.log(replay())
~~~
