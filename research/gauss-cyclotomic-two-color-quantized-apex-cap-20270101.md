# Two-color cyclotomic apex variation: discrete conference-matrix cap

Status: exact finite upper bound for the two-color apex model in Weil's CT13/Satake result (commit 7ec05442b0339f17712486c382aa9ae6398fadd2), not a sign theorem for A-B or a Hamilton-extremal theorem.

Let q=1 mod4 be an odd prime power, W the symmetric Paley conference (quadratic-character) matrix indexed by F_q with W_ij=chi(i-j), W_ii=0. Then W1=0 and W²=qI-J. The latter follows by evaluating sum_x chi((x-i)(x-j)): it is q-1 if i=j, -1 otherwise (for distinct i,j change variable to (x-i)/(x-j), which visits all values except 1). Thus for an s-card S with indicator x, y=Wx is integral, has sum zero, and ||y||²=s(q-s).

Define d=sum_(i in S)y_i=4e(S)-s(s-1), where e(S) counts QR pairs. Ordinary Cauchy-Schwarz gives d²/s+d²/(q-s)<=s(q-s), i.e. |d|<=s(q-s)/sqrt(q). Also |d|<=s(s-1) and d=-s(s-1) mod4. But the actual named y has parity y_i=s-1 mod2 inside S, and y_i=s mod2 outside, because it is a sum of respectively s-1 or s signs. This yields a sharper all-field-size inequality.

For m>0, total t, and parity b in {0,1}, with t=mb mod2, define

    a=b+2 floor((t-mb)/(2m)),
    r=(t-ma)/2,
    J(m,t,b)=(m-r)a²+r(a+2)².

This is the exact minimum square sum among m integers of parity b with sum t: transferring 2 from a larger value to a smaller one reduces square sum whenever their difference exceeds 2, leaving precisely the adjacent parity levels a,a+2. Therefore EVERY s-card obeys

    J(s,d,(s-1) mod2)+J(q-s,-d,s mod2) <= s(q-s).

The same bound is symmetric under d->-d. Let D(q,s) be the largest nonnegative integer d congruent to -s(s-1) mod4 satisfying this inequality and the obvious size bounds. Then

    |e(S)-binom(s,2)/2| <= D(q,s)/4.

In the two-color Hamilton apex law H_apex(S)=H+Qs/q-B binom(s,2)-(A-B)e(S), it follows that

    |H_apex(S)-E_shell H_apex| <= |A-B| D(q,s)/4.

The cardinality shell distribution of e is exactly symmetric, because multiplication by any nonsquare interchanges the QR/NQR graph, preserving s. All centered odd moments thus vanish, irrespective of the sign of A-B. It also follows that the two extrema are paired by a literal nonsquare scaling of the outset.

At q=13,s=6 the discrete bound allows |d|<=10, attained by the stated CT13 census. For q=29,s=14 the ordinary spectral plus integer bound is |d|<=38, but the two-shore parity energy lowers it to |d|<=34. Therefore e lies in [37,54] instead of [36,55]. This is only a necessary cap; attainment would require actual Paley cards and is not asserted. Exact arithmetic scan over primes q=5 mod8, q<1000, 2<=s<=floor(q/2) finds 8243 improved bounds out of 9455 shells, saving up to four internal edges beyond the ordinary spectral AND trivial cardinality bound. At balanced s examples (q,old D,new D) are (29,38,34), (53,94,90), (61,118,114), (109,282,278), (229,866,858). The finite scan merely illustrates the proof.

Replay:
```js
function J(m,t,b){let a=Math.floor((t-m*b)/(2*m))*2+b,r=(t-m*a)/2;return (m-r)*a*a+r*(a+2)**2}
let n=0, nImproved=0, largest=0;
for(let q=5;q<1000;q+=8){
 let prime=true;for(let p=2;p*p<=q;p++)if(q%p===0)prime=false;
 if(!prime)continue;
 for(let s=2;s<=q/2;s++){
  let d=s*(s-1);while(q*d*d>s*s*(q-s)*(q-s))d-=4;
  let old=d;
  while(d>=0&&J(s,d,(s-1)%2)+J(q-s,-d,s%2)>s*(q-s))d-=4;
  n++;if(d<old){nImproved++;largest=Math.max(largest,(old-d)/4);}
 }
}
console.log(n,nImproved,largest); // 9455 8243 4
```

Archive lenses: [score balance](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The spectral bound becomes an integral two-shore allocation problem; neither the scalar spectrum nor this parity relaxation guarantees realizability of an extremal card.
