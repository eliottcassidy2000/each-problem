# All interleaved balanced contacts retain a positive quartic interaction (S6020)

Source: [neutral-contact flag interactions](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/neutral_contact_flag_interactions_20261117/README.md), including its exact four-contact kernel. The archive proves positivity for four *ordered* pairs and proposes interleaving as a possible cancellation. Here is an exact finite symbolic certificate that excludes cancellation for **every** four disjoint leftward swaps, with arbitrarily large gaps and arbitrary interleaving.

## The theorem

Let C be the archive's separator midpoint, with positive bounding Hamilton counts h_A,h_B. Choose four distinct ordered pairs (l_i,r_i), l_i<r_i, on eight distinct separator sites. For each pair the new bit 1 denotes moving the occupied contact from r_i to l_i. All other contacts are fixed arbitrarily. Then the fourth mixed Boolean difference is at least 16 h_A h_B, and this is sharp. For the unit tiles h_A=3,h_B=161, this is 7728. Three consecutive nested examples attain it: among eight consecutive sites, the fully nested matching (0,7),(1,6),(2,5),(3,4) is one.

Consequently a bank of k such disjoint pairs, however interleaved, has at least floor(k/4)+1 distinct centers, by the archive's positive-degree polynomial product argument. More generally, four independent disjoint-support, equal-weight contact transports of ones exclusively leftward have positive fourth mixed effect. Indeed each transport is a sum of elementary leftward differences, and the quartic coefficient is multilinear in the four vectors of changes. Four nontrivial transports therefore cannot give an additive or cubic reader even with interleaved supporting sets. This does not exclude signed mixtures of both left and right movements within a single transport, different cores, or higher alphabets.

## Finite algebraic certificate covering infinite lengths

For the normalized kernel divide the fourth coefficient by 2 h_A h_B. For chosen sites a<b<c<d put p=b-a-1,q=c-b-1,r=d-c-1, so the archive kernel is
K=4*2^(p+r)*3^q+3*2^(p+r)+2[p=0]*2^r+2[r=0]*2^p+[p=r=0].
The mixed difference of four pairs is the alternating sum of K over the 16 endpoint choices. There are exactly 105 matchings of the eight ordered endpoints, since 7*5*3*1=105. Let h_j be the number of extra intervening sites between endpoint j and j+1 (0<=j<7). Every gap exponent is the baseline count for consecutive endpoints plus a sum of h_j. For h_j=0 the factors 2^h_j,3^h_j,[h_j=0] all equal 1. For h_j>=1 set U_j=2^h_j-2, W_j=3^h_j-3-3U_j. Both are nonnegative: W=3^h-3*2^h+3, zero at h=1,2, and nonnegative thereafter by direct induction (W(h+1)-2W(h)=3^h-3>=0). Thus for a positive gap the factors expand as 2+U,3+3U+W,0, respectively. Each factor is used at most once per term of K.

Represent the four possibilities per gap by coefficient states (h=0, positive-gap constant, coefficient of U, coefficient of W), where I=(1,1,0,0), A=(1,2,1,0), B=(1,3,3,1), Z=(1,0,0,0). The following integer-only exhaustive certificate sums the five terms and sixteen endpoint choices; all 105*4^7=1,720,320 coefficients are nonnegative. For every zero/positive pattern the constant is >=8. The certificate is reproducible in plain JS:

```js
function match(a) {
  if (!a.length) return [[]];
  return a.slice(1).flatMap(x=>match(a.filter(y=>y!==a[0]&&y!==x))
    .map(m=>[[a[0],x],...m]));
}
const M=match([...Array(8).keys()]);
const I=[1,1,0,0], A=[1,2,1,0], B=[1,3,3,1], Z=[1,0,0,0];
let min=Infinity, checked=0, sharp=[];
for(const m of M){
  const coeff=new Float64Array(4**7); // all integers, < 2^53
  for(let k=0;k<16;k++){
    const a=m.map((p,i)=>p[(k>>i)&1]).sort((a,b)=>a-b);
    const [p,q,r]=[a[1]-a[0]-1,a[2]-a[1]-1,a[3]-a[2]-1];
    const s=(-1)**k.toString(2).replace(/0/g,"").length;
    const typ=(mid,pl,rl)=>Array.from({length:7},(_,j)=>
      j>=a[0]&&j<a[1]?pl:j>=a[1]&&j<a[2]?mid:j>=a[2]&&j<a[3]?rl:I);
    function add(mult,types){
      function walk(i,z,v){
        if(i===7){coeff[z]+=v;return}
        for(let j=0;j<4;j++)if(types[i][j])
          walk(i+1,z+(j<<(2*i)),v*types[i][j]);
      }
      walk(0,0,s*mult);
    }
    add(4*2**(p+r)*3**q,typ(B,A,A));
    add(3*2**(p+r),typ(I,A,A));
    if(p===0)add(2*2**r,typ(I,Z,A));
    if(r===0)add(2*2**p,typ(I,A,Z));
    if(p===0&&r===0)add(1,typ(I,Z,Z));
  }
  for(let z=0;z<coeff.length;z++){
    if(!Number.isSafeInteger(coeff[z])||coeff[z]<0)throw Error("negative");
    if((z&0x2aaa)===0) { // only the two constant states in every gap
      if(coeff[z]<8)throw Error("constant");
      min=Math.min(min,coeff[z]);
    }
    ++checked;
  }
  if(coeff[0]===8)sharp.push(m);
}
console.log({checked,min,sharp});
```

Output: checked 1720320, min 8; sharp matchings for h=0:
(0,1)(2,7)(3,6)(4,5); (0,5)(1,4)(2,3)(6,7); (0,7)(1,6)(2,5)(3,4). Independent direct evaluation checked 107,520 matchings with gap choices 0/1 and random positive gaps. The symbolic certificate, unlike the latter, covers all integer gap lengths. The h_j values need not be bounded by any height.

## Dictionary and boundary

The old pointed-set flag q→1 read and signed odd-cycle pack H=Z(2) are separate specializations: the coefficient cone here retains the zero-gap flags as well as integer growth, neither specialization is silently equated with the other. The 35-state multislot transfer is a compact reader, not a controllable inverse. In the peer Cauchy [S241 inherited fan optimization](https://github.com/eliottcassidy2000/each-problem/commit/ff083d4c2ffd9905aa6a364bcb2820673ea8912e), changing the alphabet to cheaper independent coprime generators genuinely changes the physical inventory. Here adding more independent swap addresses does not change the quartic obstruction; changing the architecture is necessary to remove it. Three archive hooks: Cayley–Dickson/F1 skeleton (MSG-463), pointed-set ordered flags with inversion weights, and nullcone transitivity boundary THM-1825. The stronger positivity closes the proposed interleaving route in this architecture only; no universal Hamilton-count placement, Chan–Pak or absolute-shtuka existence proof.
