# Uniform cancellation in the top 5% of Walsh degrees

For any tournament on n vertices, let P_(2k) be the degree 2k part of the mean-normalized Hamilton path count, and put s=n−2k. Then
`|P_(2k)| ≤ (10/7)(4/5)^k (995/128)^s`.
In particular the sum of all terms with 2k≥.95n is O(n exp(−.003n)), uniformly for |t|≤1. This extends the [five-edge-window bound](https://github.com/eliottcassidy2000/each-problem/commit/595944bb3622dd9d295148f51c8b3f29f4cc77b4); the middle linear degrees remain open.

Use the even-path forest formula: for ordered half-lengths j_1+...+j_r=k, the total sign-blind weight after symmetrizing the r paths is binom(s,r) times the sum over such compositions. The signed multiplier for the corresponding shape is the mean of its product over injective vertex assignments.

Group the two-edge components in pairs. With their six labels fixed as a set, the exact maximum absolute signed mean over the 6! assignments is 7/15. For m such components, use (7/15)^floor(m/2) ≤ (10/7)(7/10)^m. An entire unfixed four-edge or six-edge path has absolute mean at most 2/5 or 1/5 respectively. A path with one fixed endpoint has bounds 1/2 and 1/5 at lengths 4 and 6; a six-edge path with both endpoints fixed has bound 2/5.

For paths of lengths 8/10/12 split into two disjoint open-ended windows of lengths 4+4, 4+6, 6+6, with their common endpoint frozen. Inserting as many internal six-edge windows as desired between those two end windows multiplies the bound by 2/5 per window. Condition simultaneously on all window boundary labels and the sets of free labels of each window, paired wedge, or entire shorter component. The remaining permutations are independent (shared window endpoints are frozen), so their multipliers multiply. The resulting half-length weights have generating function
`W(z)=.7z+.4z²+.2z³+(.25z⁴+.1z⁵+.04z⁶)/(1−.4z³)`.
Thus |P_(2k)| is bounded by 10/7 times the coefficient of z^k in (1+W(z))^s. At z=5/4, 1+W=995/128. The exponent at the top-5% boundary is (19 log(5/4)−2 log(995/128))/40 >.003. The inequality with zero instead of .003 already follows by rational squaring and powering.

## Exact certificate for the six local bounds (JavaScript)

```js
function test(n, segments, fixed, expected) {
  const e=Array.from({length:n},()=>Array(n)); let bits=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
    if (!(fixed[0]===i && fixed[n-1]===j)) e[i][j]=e[j][i]=bits++;
  const f=new Int32Array(1<<bits);
  function visit(a,seen) {
    if(a.length===n){let m=0,z=1;for(const [start,end] of segments)
      for(let i=start;i<end;i++){const u=a[i],v=a[i+1];m|=1<<e[u][v];if(u>v)z=-z;}
      f[m]+=z; return;}
    for(let j=0;j<n;j++)if(!(seen>>j&1)
      && (fixed[a.length]===undefined ? !Object.values(fixed).includes(j) : fixed[a.length]===j))
      visit([...a,j], seen|1<<j);
  }
  visit([],0);
  for(let w=1;w<f.length;w<<=1)for(let i=0;i<f.length;i+=2*w)for(let j=i;j<i+w;j++){
    const a=f[j],b=f[j+w];f[j]=a+b; f[j+w]=a-b;
  }
  let best=0;for(const t of f)best=Math.max(best,Math.abs(t));
  if(best!==expected)throw Error([n,best,expected]);
}
test(6,[[0,2],[3,5]],{},336);
test(5,[[0,4]],{},48);
test(7,[[0,6]],{},1008);
test(5,[[0,4]],{0:0},12);
test(7,[[0,6]],{0:0},144);
test(7,[[0,6]],{0:0,6:6},48);
```

These are maxima of absolute signed sums with normalization respectively 720, 120, 5040, 24, 720, 120. This is a uniform estimate over boards, not a solution of Chan–Pak and not control of the whole high-degree remainder at t=1.
