# C079: halving-debt criterion and a narrow terminal fiber

Read receipt: owner conversation C079 (UTF-16 offsets [797543,799502), checksum d581282c over the entire 1,147,554-code-unit source). This section proposes binary initial addresses, ternary terminal addresses, and the target 4K>=7m-o(m). The following is an exact reduction and finite-word theorem, not a proof of universal descent.

## 1. A precise equivalence, including cycles

Let T(x)=(3x+1)/2^k for positive odd x, k=v2(3x+1), and K_m=sum of the first m exponents. Then Collatz is equivalent to: for every positive odd x, limsup K_m/m >= 7/4. In fact any fixed c in (log2(10/3),2] works. Collatz implies the limit is 2. Conversely an orbit avoiding 1 stays >=3 forever. Telescoping gives
```
K_m log 2 = m log 3 + log(x_0/x_m) + sum_{i<m} log(1+1/(3x_i)).
```
Thus limsup K_m/m <= log2(10/3) < 7/4, even without assuming divergence or excluding cycles. There is no need for a separate cycle check. A uniform finite lower bound in m across *all* x is false: x=2^(m+1)u-1 yields m consecutive k=1 (all intermediate odd), and x_m=2*3^m*u-1; taking u a multiple of 3 even keeps all endpoints prime-to-3. The proposed asymptotic must be pointwise in a fixed integer.

## 2. Terminal read as a physical fiber

For a positive word k_1,...,k_m write j-th cumulative exponent K_j, K_0=0, K=K_m. Set B=sum_{j=0}^{m-1} 3^(m-1-j)2^K_j. The exact identity is 2^K y=3^m x+B. Every word has exactly one odd initial cylinder modulo 2^(K+1) and exactly one odd terminal cylinder modulo 2*3^m. Indeed backward iteration from an odd y satisfying 2^K y=B mod 3^m is integral at every step by recursive reduction modulo 3; all inverse values are odd, and sufficiently large y makes every value positive. Conversely the stated word is forced by the exact odd endpoints. Varying y by 2*3^m varies x by 2^(K+1). If two distinct words with equal m,K have equal terminal residue, they give distinct positive roots of the same actual endpoint for all sufficiently large y in that cylinder. The roots differ by (B'-B)/3^m. They cannot give the same x because its valuation word is unique.

The first equal-m,K terminal collision in the sector K<=floor(m log2 3) occurs at m=7,K=11, words (1,3,1,1,1,1,3), (2,3,1,1,1,2,1), B=4591,8965. They meet at y=911+4374u from x=851+4096u and 849+4096u, respectively, for u>=0. This is not a no-drop pair (the second word starts k=2). Minimality for m<=6 follows by the finite exact composition replay below.

More generally with K=floor(a m), a>1, the number of words is binom(K-1,m-1). There are at most 2*3^(m-1) terminal residue classes mod 3^m (each terminal is a 3-unit). Thus one common physical endpoint has at least the ceiling of their quotient distinct roots with equal m,K. The quotient grows exponentially when a log a-(a-1)log(a-1)>log 3, i.e. a>1.64179412077..., including a=7/4. This is an endpoint crowding theorem, not an orbit drift theorem.

## 3. A sharp explicit width bank for slope-safe words

Call a word slope-safe when 2^K_j<=3^j at every prefix (strict for j>0). These words never fall below x at odd checkpoints. Put L_j=floor(log2(3^j)), and fix m,K with m<=K<=L_m. The exact extrema of B over slope-safe words with this K are
```
B_min=3^m-2^m,
B_max=sum_{j=0}^{m-1} 3^(m-1-j) 2^min(L_j,K-m+j).
```
The lower word places all extra exponent at the last step. The upper prefix is feasible because both L_j and K-m+j increase by at least one at each step, their minimum has the same property, and the endpoint equals K. Every feasible prefix is bounded by these lines. The extrema therefore follow term by term with no statistical independence hypothesis.

Since k_1=1 for every slope-safe word, x=3 mod 4. Hence at any named endpoint the exact upper bound on the number of distinct starting seeds of length m and total K is
```
1+floor((B_max-B_min)/(4*3^m)).
```
This follows from physical spacing four and the exact width of the affine fiber. It is a bound, not a claim all lattice sites are realized. It is uniformly 1 through m=20, even maximizing K=L_m. At m=20 the width is about 3.9592868, at m=21 about 4.164484, so only then does this certificate allow two. This does not assert a collision at 21. It is an explicit exclusion on the slope-safe sector, not on every finite positive ascent with additive intercept.

As m grows, the uniform bound is m/(24 log 2)+o(m): the upper sum with K=L_m is at most (1/3)sum_{j<m} 2^(-{j log2 3}) after division by 3^m. Equidistribution of irrational rotation (log2 3 irrational by unique factorization) gives mean integral_0^1 2^-t dt=1/(2 log 2). Subtract B_min/3^m, divide by 4, and absorb constants. In fact K=L_m realizes the untruncated L_j in the sum, since L_m-L_j>=m-j. Thus exponential endpoint crowding cannot be matched by simultaneous slope safety.

The upper rule transfers to actual no-drop finite histories of sufficiently high starting height: if x_i>=x for i<=m, then for each j, 2^K_j/3^j <= exp(j/(3x)) by the telescoping product. If a prefix violates the slope, its ratio is >=1+3^-j. Since log(1+3^-j)>=1/(3^j+1), high roots x>m(3^m+1)/3 prohibit such a violation. Thus the no-drop exclusion through 20 odd steps also applies to such high roots.

## 4. Exact replay (JavaScript)

```js
let collisions=[];
for(let m=1;m<=7;m++){
  let p=3**m;
  for(let K=m;2**K<=p;K++){
    let seen=new Map();
    function visit(j,s,B,w){
      if(j===m){
        if(s===K){let r=B%p;if(seen.has(r))collisions.push([m,K,seen.get(r),w,B]);else seen.set(r,w);}
        return;
      }
      for(let k=1;k<=K-s-(m-j-1);k++)visit(j+1,s+k,3*B+2**s,[...w,k]);
    }
    visit(0,0,0,[]);
  }
}
if(collisions.some(c=>c[0]<7)||!collisions.some(c=>c[0]===7&&c[1]===11))throw Error("collision");
for(let m=1;m<=21;m++){
  let p=3n**BigInt(m), b=0n, q=1n;
  for(let j=0;j<m;j++){let d=1n;while(2n*d<=q)d*=2n;b+=3n**BigInt(m-1-j)*d;q*=3n;}
  let width=b-(p-2n**BigInt(m));
  if((width>=4n*p)!==(m===21))throw Error("width cutoff");
}
```

The distinction is the same as the peer's [neutral monodromy partition](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a): an exact quotient read gives a fiber but does not identify named lifts; the additional prefix and physical lattice mark limits that fiber. Next target: exploit inter-prefix constraints to extend the width exclusion beyond the first allowed pair, or exhibit such a pair. Genuine Collatz convergence remains open.
