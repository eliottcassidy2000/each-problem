# One balanced apex and a sharp simultaneous modulus law for nested returns

Let L(R) add u,v with $u\to R\to v\to u$, and let H count Hamilton paths. Fix $d\ge2$ and modulus $M\ge2$.

**Theorem.** At a single fixed order, the vector
$$
 (H(R),H(LR),\ldots,H(L^{d-1}R))\pmod M
$$
can cover **all** of $(\mathbb Z/M)^d$ if and only if every prime divisor of M is greater than $2d$. In the positive case R can always be taken to be a strong transitive-base one-apex fan, **with exactly the same number of ones and zeros for every output**. Its order is $O(dM^2)$. In particular the [rooted unlabelled even-graph fan](https://github.com/eliottcassidy2000/each-problem/commit/2b23fb2c798b28b77ef5ce0535d05140c7ee023d) is fixed. In the negative case even allowing arbitrary tournaments at the fixed order does not help.

This is a joint statement, unlike the [one-residue reset construction](https://github.com/eliottcassidy2000/each-problem/commit/12be3cf7d8007c97d8beda2deeb9a7fc088214bd). It neither prescribes exact unbounded H values nor settles Chan–Pak.

## 1. Operator

For each disjoint pack P of directed odd cycles give weight $2^{|P|}$ and form
$$
 F_R(t)=\sum_P 2^{|P|}t^{|R|-|\operatorname{supp}P|+|P|}.
$$
The exponent counts atoms: one per cycle and one per unused vertex. Thus $F_R(1)=H(R)$ by the odd-cycle formula; it is multiplicative under ordered sums. The exponent has the parity of $|R|$ and is positive for nonempty R.

The [extreme-flip identity](https://github.com/eliottcassidy2000/each-problem/commit/401d0fa178a6435c0e162ea28c4ef217539178c1) extends to
$$
 F_{LR}(t)=t^2 F_R(t)+t(F_R(t+1)-F_R(t-1)).
$$
Indeed the new pair is unused, or it closes a Hamilton path on a nonempty odd subset S. In the latter case the contribution is $2t\sum_{|S|\ {\rm odd}} H(R[S])F_{R-S}(t)$. Expand both factors in packs. Each atom has odd size and can be placed in S or outside it. Selecting an odd number of atoms gives the displayed difference.

At 1, the first d iterates are a lower triangular linear combination of $F_R(1),\ldots,F_R(d)$, with diagonal $0!,1!,\ldots,(d-1)!$: reaching j+1 in j steps requires j upward steps. The coefficient at zero vanishes as $F_R(0)=0$ for a nonempty input. For $p\mid M$ with $p\le 2d$, the input vector modulo p cannot fill the space: either it contains $F_R(p)=0$ or two indices are negatives of one another and parity ties their entries. Fixed order zero offers only one board. This proves necessity.

## 2. The two frequencies of each test point

On an m-bit apex word w, 1 means the apex beats that base vertex and the base is in increasing order. Every cycle meets the apex. Write
$$
 S_q(w)=\sum_{i<j:w_i=1,w_j=0} q^{j-i-1}.
$$
For unit t,
$$
 F_w(t)/t^{m+1}=1+t^{-2}(S_{1+1/t}(w)+S_{1-1/t}(w)).
$$
Choose an even number of intermediate base vertices in a cycle; the two binomial expansions remove the odd choices. At $t=1$ the zero frequency counts adjacent 10s, including the convention $0^0=1$.

Suppose now every prime of M exceeds $2d$. Take $h=2\varphi(M)\ge2d+2$. All nonzero frequencies in the display for $1\le t\le d$ are units with $q^h=1$ and $q-1$ a unit. Use the following blocks:

* $U=1^h0^h$;
* for $1\le i\le2d$, $V_i$ moves the one at zero-based position i of U to position $h+i$;
* either $UU$ or $1^{2h}0^{2h}$ as a double slot.

All begin with one and end with zero. Each block has a constant number of ones and of zeros in each position class modulo h. Hence every cross-block sum in each nonzero frequency vanishes by the geometric sum, and adjacent 10s never cross a seam. All lengths are multiples of h, so the outside factor $t^{m+1}=t$ is fixed modulo M.

At $t=1$ the two double slots differ by one, since the powers-of-two sums vanish but they have two versus one adjacent 10s. For $t\ge2$ they agree. This gives the first coordinate separately.

## 3. Full rank at all remaining coordinates

For a nonzero frequency q the difference from U to $V_i$ is
$$
 g_i(q)=\sum_{a=0}^{i-1}q^a-\sum_{a=2}^{i+1}q^{-a}.
$$
To see this, the new zero receives the i preceding ones. The old zero at $h+i$ lost the other $h-1$ incoming contributions with sum $-q^{-1}$, the moved one originally saw a full period of zeros, and now sees the suffix of length $h-i-1$. Combining gives the formula. Set $g_0=0$. Its first differences are $b_i(q)=q^i-q^{-i-2}$, $0\le i<2d$.

Work modulo each prime p dividing M. Put $q_j=(j+1)/j$, $1\le j\le d$. Up to the invertible row scale $t^{-1}$, the rows of the differenced matrix for $t=2,\ldots,d$ are
$$
 b_i(q_t)+b_i(q_{t-1}^{-1})=b_i(q_t)-q_{t-1}^2 b_i(q_{t-1}).
$$
The nodes $q_j,q_j^{-1}$ are all distinct except possibly the self-pair $q_d=-1$ when $p=2d+1$: a reciprocal collision requires $j+k+1=0\bmod p$. Thus the vectors $(b_i(q_j))_{0\le i<2d}$ are independent by Vandermonde, omitting that possible zero last vector. The displayed rows are independent even in this boundary case: inspect the coefficients of $b(q_1),b(q_2),\ldots,b(q_{d-1})$ successively. First differencing was invertible. This proves rank $d-1$ for the original single-slot changes below the first coordinate.

A unit minor modulo p lifts to every power of p dividing M, and CRT glues the coefficient choices even if the selected minors differ. For each i take M−1 slots switchable between U and $V_i$, and M−1 double slots. Start at the all-baseline word and use each coefficient's least nonnegative representative as the number of switches. The single slots set coordinates 2 through d and the double slots correct coordinate 1. Every word has length $4h(d+1)(M-1)$ and half its bits set. The closing arc and spine give strongness. The triangular operator in Section 1 has unit diagonal entries modulo M, completing the proof.

## 4. One fixed context for every payload

For $d=2$ and $\gcd(M,6)=1$ choose a fan G with $F_G(1)=1,F_G(2)=0\bmod M$. For **every** tournament R,
$$
 H(L(R\to G))=H(R)H(G)+F_R(2)F_G(2)\equiv H(R)\pmod M.
$$
This uses only one return pair and the fixed fan; R remains induced. More generally any two scalar coefficients are possible. At 3 no such marker exists: $F_G(2)=(-1)^{|G|}H(G)\bmod3$. That obstruction is to these two independent coefficients, not to [strong extensions by other means](https://github.com/eliottcassidy2000/each-problem/commit/f6511ac07ecac429c6aa1817664ce37da2800731).

## Check

The following JavaScript scans the actual words, not the formula for the differenced columns. All 142 admissible pairs $(p,d)$ for primes through 47 and $d\ge2$ pass, including all $p=2d+1$ boundaries.

```js
function check(p,d) {
 let h=2*(p-1)
 const U='1'.repeat(h)+'0'.repeat(h)
 function V(i){return U.slice(0,i)+'0'+U.slice(i+1,h+i)+'1'+U.slice(h+i+1)}
 function pow(a,n){let b=1;while(n-->0)b=b*a%p;return b}
 function read(w,t){
    let val=1
    for(let sign of [-1,1]){
      let q=(1+sign*pow(t,p-2)+p)%p,s=0
      for(let b of w){
        if(b==='0')val=(val+pow(t,p-3)*s)%p
        s=(s*q+Number(b))%p
      }
    }
    return val*pow(t,w.length+1)%p
 }
 let vals=Array.from({length:d},(_,j)=>j+1)
 function delta(a,b){return vals.map(t=>(read(a,t)-read(b,t)+p)%p)}
 let rows=Array.from({length:2*d},(_,i)=>delta(V(i+1),U))
 rows.push(delta(U+U,'1'.repeat(2*h)+'0'.repeat(2*h)))
 for(let j=0;j<d;j++){
  let idx=rows.findIndex((v,i)=>i>=j&&v[j])
  if(idx<0)throw Error(p+' '+d)
  ;[rows[j],rows[idx]]=[rows[idx],rows[j]]
  let z=pow(rows[j][j],p-2)
  for(let i=j+1;i<rows.length;i++){
   let b=rows[i][j]*z%p
   rows[i]=rows[i].map((v,k)=>(v+p*p-rows[j][k]*b)%p)
  }
 }
}
let total=0
for(let p of [5,7,11,13,17,19,23,29,31,37,41,43,47]){
 for(let d=2;2*d<p;d++){check(p,d);total++}
}
console.log(total)
```