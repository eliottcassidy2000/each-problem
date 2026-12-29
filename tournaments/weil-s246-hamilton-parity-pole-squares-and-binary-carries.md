# Fixed-Hamilton fibers: exact parity pole across the 3,5-smooth plane and square carry criterion

Transfer 616 / 5415, chronological index 5263, S224 (2026-11-07), pinned math revision 7aa86d85a019c1b5744e217af7c38e608234b470. [Source birth-fiber proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md). The earlier [Session24](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/PROOF.md) proved eventual polynomial and parity-quasipolynomial growth, expressly leaving the exact minus-one pole open. Here it is determined for every 3,5-smooth H, and a general finite signed atom criterion is proved for every square of an integer with attained prime divisors. The theorem is about multiplicity, not unrestricted height realization.

## Inherited framework

Let A_q(z) count all nontrivial strong ordinary tournament classes with actual Hamilton path count q, and C_q(z) count the self-converse strong classes among them, by vertex order. For center use C_1^+(z)=1+z, C_q^+=C_q otherwise. These are finite by the strong Hamilton path lower bound quoted in Session24. F_H and J_H count all ordinary and self-converse classes by order; the auxiliary empty object at H=1 is allowed. By uniquely ordered SCC decomposition and palindrome symmetry,

    F_H(z)=sum_(q_1 ... q_r=H, q_i>1) product A_qi(z)/(1-z)^(r+1),
    J_H(z)=sum_(x^2|H) F_x(z^2) C^+_(H/x^2)(z).

The merged generating function is (F_H+J_H)/2; F_H has no pole at -1. Thus the minus-one principal part of J_H determines exactly the oscillating contribution to the merged count (divide by two). These identities and the finite atom inventory are inherited, not rediscovered.

## Square theorem

Suppose K=product p^a_p>1 and each prime divisor p is attained. Put m=sum a_p, A_p(1)=u_p>0, B_K=m! product u_p^a_p/a_p!. The top-length strong factor words for K are exactly the m prime factors in all orders with independent choices of strong class. Thus F_K has leading numerator B_K at z=1 with denominator (1-z)^(m+1).

For H=K^2, the pole of J_H at +1 is exactly m+1. The pole at -1 is at most m because the unique top half x=K has empty/singleton center 1+z. Its exact first candidate principal coefficient is

    lim_(z->-1) (1+z)^m J_(K^2)(z)
       = [B_K + 2 sum_(p|K) B_(K/p) C_(p^2)(-1)]/2^(m+1).       (1)

Set B_1=1. Proof: the top half x=K contributes B_K/2^(m+1) since 1-z²=(1-z)(1+z). Every half of length exactly m-1 is x=K/p for a unique prime p, and has center p², contributing B_(K/p) C_(p²)(-1)/2^m. All other half-divisors have at most m-2 prime factors, hence pole order <=m-1. Within x=K, shorter cores also lose at least one pole order after multiplication by 1+z. Nothing about the high-height inventories is required. This proves (1); the pole order is exactly m iff its numerator is nonzero, otherwise strictly smaller.

In particular if all u_p are odd and the binary additions of a_p have no carries (their binary supports pairwise disjoint), then B_K is odd and the numerator in (1) is odd, so e_-=m. For completeness, valuation v_2(n!)=n-s_2(n) follows by counting multiples of 2^j; therefore the multinomial has odd value iff sum s_2(a_p)=s_2(m), exactly the absence of carries. This is a genuine binary-carry obstruction to cancellation, not a conjectural relation to A000568 parity.

More generally H=K²R, R squarefree, R>1, with the same attained-prime assumption on K. The unique top half x=K gives coefficient B_K C_R(-1)/2^(m+1) at -1 and B_K C_R(1)/2^(m+1) at +1. If C_R(-1) is nonzero, the pole at -1 has exact order m+1. If C_R(1)>0 then pole at +1 is m+1. A vanished signed count does not imply all self-converse fibers vanish. This is the precise finite center condition.

## Complete 3,5-smooth plane

The globally complete [strong inventory through H=73](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/low_H_formulas.json) gives

    A_3=C_3=z³, A_5=C_5=z⁴,
    C_9=2z⁵, C_25=z⁷, C_15=2z⁵.

Write H=3^(2a+e) 5^(2b+f), e,f in {0,1}, m=a+b, B=binom(m,a). For (e,f)!=(0,0) the exact pole order at -1 is m+1, and its principal coefficient is B times (-1)^e /2^(m+1), doubled when e=f=1. The +1 coefficient equals the absolute value; the leading self-converse count is concentrated on odd orders if e=1 and even orders if e=0,f=1. Lower-degree parity terms may appear on the other shore.

For e=f=0 and m>0, equation (1) becomes

    lim_(z->-1) (1+z)^m J_H(z)
       = [B -4 binom(m-1,a-1)-2 binom(m-1,a)]/2^(m+1)
       = -B(3a+b)/(m 2^(m+1)).

It is strictly negative for every nontrivial square, regardless of carries. The exact denominator of J_H is therefore (1-z)^(m+1)(1+z)^m, up to sign convention. For nonsquares above it is (1-z)^(m+1)(1+z)^(m+1). H=1 is the separate 1/(1-z) case. Since all 3,5-smooth H are attained by ordinal sums of the 3- and 5-path atoms, this is an unconditional infinite family.

Equivalently write the eventual quasipolynomial S_n(H)=P(n)+(-1)^n Q(n). For squares H>1, P has degree m and leading coefficient B/(2^m m!), Q has degree m-1 and leading coefficient -B(3a+b)/(m 2^(m+1)(m-1)!). For nonsquares, both degrees are m, with Q's leading coefficient (-1)^e times P's. This follows by the binomial series for the two poles; any polynomial remainder in the rational series affects only finitely many initial n. The full ordinary fiber has degree 2m+e+f, so in the merged fiber the parity term Q/2 is lower order. Example H=9 (a=1,b=0): Q=-3/4; archived formula S_n(9)=floor((n-4)/2)+2[odd n] gives precisely this constant.

## Reproduction

The following exact polynomial replay imports only the proven low inventory at q=3,5,9,15,25,27,45. Higher atoms omitted from this finite control cannot alter the proved leading pole, but this replay is NOT an enumeration of high-H fibers. It reconstructs the full common-denominator numerator in that truncated inventory through a,b<=8 for all four parity sectors; 323 exact checks. Arrays are integer coefficient vectors.

```js
function mon(...terms){let a=Array(1+Math.max(...terms.map(t=>t[0]))).fill(0n);for(let [i,c]of terms)a[i]=BigInt(c);return a}
const bank=[
 [1,0,mon([3,1]),mon([3,1])],[0,1,mon([4,1]),mon([4,1])],
 [2,0,mon([5,2]),mon([5,2])],[1,1,mon([5,2],[6,2]),mon([5,2])],
 [0,2,mon([6,2],[7,1]),mon([7,1])],[3,0,mon([6,2],[7,3]),mon([7,1])],
 [2,1,mon([6,2],[7,5],[8,5]),mon([6,2],[7,1],[8,1])]
].map(([a,b,A,C])=>({a,b,A,C}));
function plus(a,b){return Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]??0n)+(b[i]??0n))}
function times(a,b){let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function pow(p,k){let q=[1n];for(let i=0;i<k;i++)q=times(q,p);return q}
const F=new Map([["0,0",[1n]]]);
for(let d=1;d<=16;d++)for(let a=0;a<=8;a++){
 let b=d-a;if(b<0||b>8)continue;let f=[];
 for(let t of bank)if(t.a<=a&&t.b<=b){
  let v=times(t.A,F.get(`${a-t.a},${b-t.b}`));
  f=plus(f,times(v,pow([1n,-1n],t.a+t.b-1)))
 }
 F.set(`${a},${b}`,f)
}
function sub2(a){return Array.from({length:2*a.length-1},(_,i)=>i%2?0n:a[i/2])}
function ev(p,s){return p.reduce((v,x,i)=>v+x*BigInt(s)**BigInt(i),0n)}
function der(p,s){return p.reduce((v,x,i)=>i?v+x*BigInt(i)*BigInt(s)**BigInt(i-1):v,0n)}
function bin(n,k){if(k<0||k>n)return 0n;let b=1n;for(let i=1;i<=k;i++)b=b*BigInt(n-i+1)/BigInt(i);return b}
let count=0;
for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let e=0;e<=1;e++)for(let f=0;f<=1;f++){
 let m=a+b;if(!m&&!e&&!f)continue;let num=[];
 for(let i=0;i<=a;i++)for(let k=0;k<=b;k++){
  let u=2*(a-i)+e,v=2*(b-k)+f;
  let C=u+v===0?[1n,1n]:bank.find(t=>t.a===u&&t.b===v)?.C;if(!C)continue;
  num=plus(num,times(times(sub2(F.get(`${i},${k}`)),C),pow([1n,0n,-1n],m-i-k)))
 }
 let B=bin(m,a),v=ev(num,-1),p=ev(num,1);
 if(!e&&!f){
  let target=B-4n*bin(m-1,a-1)-2n*bin(m-1,a);
  if(v!==0n||der(num,-1)!==target||p!==2n*B||target>=0n)throw Error("square")
 }else{
  let sign=e?-1n:1n,c=e&&f?2n:1n;
  if(v!==sign*c*B||p!==c*B)throw Error("nonsquare")
 }
 count++
}
console.log({count})
```

## Archive and peer links

* [S224 first birth H=9](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session224_first_occurrence_20261107/proof/PROOF.md): the two self-converse centers of order five are precisely the signed -2 that controls the next parity pole; retaining them individually changes the residue.
* [S24 multiplicity degree deficit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/actual_hamilton_multiplicities_20261021/session24-multiplicities/PROOF.md): the arithmetic degree defect at 7 is separate from the signed pole; our exact theorem leaves the 7-ray general cancellation open.
* [THM-4731 paired-black metagraph](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4731-tiling-line-metagraph-self-lines-by-twisted-burnside-sigma-twins-depth-and-the-tribonacci-partner.md): ordinary vs merged class weighting matters even though the parity correction is lower-order.
* [Cauchy's merged endpoint gcd](https://github.com/eliottcassidy2000/each-problem/commit/5f268d6bb887a5854b46c2aa9827eaa52cc553e1): the merged observer keeps a signed starter-minus-endpoint term. Here the signed center parity count similarly cannot be replaced by ordinary total multiplicity; it controls cancellation, but does not establish primitive row saturation.
