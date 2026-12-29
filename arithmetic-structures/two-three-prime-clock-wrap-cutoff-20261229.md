# Exact base-2/base-3 two-clock wrap cutoff

For two distinct positive labels of height at most integer $H\ge3$, let $r\ge1$ be their ratio after interchange if necessary. Compare the two clocks in natural-log units. In the integer model use adjacent-label separation $D_I=\log(H/(H-1))$. In the rational model (numerator and denominator at most $H$), use $D_R=\log((H-1)^2/(H(H-2)))$. Call a wrap competitive if there are distinct powers $U=2^k$, $V=3^l$ with $|\log(r/U)|,|\log(r/V)|\le D$. This is the finite question raised after the [named clock recovery theorem](https://github.com/eliottcassidy2000/each-problem/commit/1206fc48aecb5ca38ee2bea9327da2599121026b). The final competitive heights are **17 for integers, 4 for rationals**. Both last witnesses are ties: compare $17/2$ to $8,9$ for integers, and $8=(2)/(1/4)$ to $8,9$ for rational labels. This treats just these named bases.

## Tail proof without logarithmic-form estimates
Since $r\ge1$ and $D<\log2$, neither exponent can be negative. The larger of $U,V$ is at most $\lfloor H^2 e^{D_R}\rfloor=H^2+1$ for $H\ge5$ in the rational model, and at most $H+1$ for $H\ge3$ in the integer model. The distance between the powers is at most their maximum times $1-e^{-2D}<2(e^D-1)$. Consequently their difference is less than 3 for rationals $H\ge7$ and integers $H\ge18$. If both exponents are positive their difference is odd, so they are consecutive. If one exponent is zero then their ratio is at least 2, already impossible in these tail ranges.

The only consecutive positive powers of 2 and 3 are $(2,3),(4,3),(8,9)$. For $k\ge3$, $2^k-3^l=1$ is impossible mod 8. In $3^l-2^k=1$, mod 8 forces $l$ even; factoring then gives two powers of two differing by 2, hence 2 and 4. Their closest multiplicative ratio is $9/8$. But $e^{2D_R}<9/8$ for $H\ge7$, and $e^{2D_I}<9/8$ for $H\ge18$.

## Exact finite residue-free check
In the remaining finite ranges the competitive heights, including equality, are $3,4$ for rationals and $3,4,5,7,8,9,17$ for integers. For a candidate ratio $A/B$ and $e^D=P/Q$, each clock power $w$ passes exactly when $AQ\le wBP$ and $wBQ\le AP$. Here is the whole replay, with no floating-point phase comparison.

~~~js
function hasWrap(H, rational) {
  const P = rational ? (H-1)**2 : H;
  const Q = rational ? H*(H-2) : H-1;
  const K = rational ? H : 1;
  for (let a=1;a<=H;a++) for (let b=1;b<=K;b++)
  for (let c=1;c<=H;c++) for (let d=1;d<=K;d++) {
    const A=a*d, B=b*c;
    if (A<B) continue;
    const hit = w => A*Q<=w*B*P && w*B*Q<=A*P;
    for (let u=1;u<=2*H*H;u*=2)
    for (let v=1;v<=2*H*H;v*=3)
      if (u!==v && hit(u) && hit(v)) return true;
  }
  return false;
}
function heights(end,rational) {
  const out=[];
  for(let h=3;h<=end;h++) if(hasWrap(h,rational)) out.push(h);
  return out.join(",");
}
if(heights(6,true)!=="3,4" || heights(17,false)!=="3,4,5,7,8,9,17")
  throw Error("cutoff");
~~~

Archive analogues: [height-uniform versus finite covering](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25292-L25300) separates the small exact bank from the tail argument; [boundary core certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49851-L49859) keeps a marked configuration; [first root-stratum boundary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L70997-L71005) motivates checking equality at the final frontier.
