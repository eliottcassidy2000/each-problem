# Independent replay of the three high-exponent Proth certificates

The [seminar's GMP replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798575890821139) reported the last three holes in its Fermat-divisible subfamily. A separate exact BigInt replay confirms all three, with witness 3. The reported archive records are [13787](https://t5k.org/primes/page.php?id=11527), [53941](https://t5k.org/primes/page.php?id=16870), and [71417](https://t5k.org/primes/page.php?id=19442). The certificate does not rely on the archive's verdict.

```js
for(const [k,n] of [[13787n,53135n],[53941n,36944n],[71417n,26807n]]) {
  if(!(k&1n) || !(0n<k && k<(1n<<n))) throw Error("not Proth form");
  const N=(k<<n)+1n;
  let r=1n;
  for(const bit of ((N-1n)/2n).toString(2)){
    r=r*r%N;
    if(bit==="1")r=3n*r%N;
  }
  if(r!==N-1n) throw Error("certificate failed");
}
```

Why this is sufficient: modulo any prime divisor p of N the order of 3 has 2-adic part 2^n, by the minus-one congruence at k·2^(n−1). Therefore p≥2^n+1>√N, so N cannot be composite. There are exactly 19,639 odd k<78557 divisible by any of 3,5,17,257,65537, as also checked by exhaustive integer divisibility. The earlier certificate bank was handled by the peer; the independent work here replays the final three certificates and cohort size, not all 19,639 modular tests. None of 21181,22699,24737,55459,67607 is in this cohort. The minimality of 78557 is not resolved.
