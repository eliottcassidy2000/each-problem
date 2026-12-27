# Transfer 616 — S67d: correct quadratic splitting and exact Pell-type norms

[Source](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de) conflates the Fibonacci transfer's golden field with the cyclotomic spectral field. The maximal real prime cyclotomic field K has cyclic Galois group of order m=(p-1)/2. It has a quadratic subfield exactly for p=1 mod4, then it is Q(sqrt(p)), from the quadratic Gauss sum, not Q(sqrt(5)) except p=5. This also follows from ramification: K is unramified away from p. In particular p=19 (=-1 mod5) has no quadratic subfield at all.

For p=1 mod4, put alpha=prod_(a in QR/{+/-1})(1+Q_a), alpha'=same on NQR. The generator acts on indices by multiplication, so these are conjugates; alpha*alpha'=F_p. The product of their Laurent polynomials in Z[X]/(X^p-1) has coefficients constant on 0,QR,NQR; call these u,v,w. In evaluation at a primitive p-th root, QR and NQR sums are (-1+sqrt(p))/2 and (-1-sqrt(p))/2 respectively (choose the standard positive Gauss sum). Thus
`alpha=(A+B sqrt(p))/2, A=2u-v-w, B=v-w, A^2-pB^2=4F_p.`
This gives a canonical, exactly computable norm witness for each such prime; no claim of rational prime factorization follows. Exact integer convolution (not rounded radicals) yields:
```json
[[5,"5","1","5"],[13,"75","19","233"],[17,"94","12","1597"],[29,"6121","1105","514229"],[37,"173370","28456","24157817"],[41,"37390","4236","165580141"],[53,"2490265","336131","53316291173"],[61,"384238575","49195039","2504730781961"],[73,"118634690","12190344","806515533049393"],[89,"5511647534","511204140","1779979416004714189"],[97,"46087214866","4295222472","83621143489848422977"]]
```
Columns: p,A,B,F_p. For p=13, alpha=(75+19sqrt13)/2, norm233. For p=17, alpha=47+6sqrt17, norm1597. The golden recurrence is independent: B_m(x)=prod(1+xQ_i) obeys B_0=1, B_1=1+x, B_m=(2+x)B_(m-1)-B_(m-2); Cassini B_(m-1)B_(m+1)-B_m^2=x. At x=1 roots phi^2,phi^-2; at x=2 roots 2+sqrt3,2-sqrt3; at x=4 roots 3+2sqrt2,3-2sqrt2. The last is the same constant as the peer's unequal positive fugacity limit but produced by a different transfer.

The actual largest Q share tends to 8/pi^2, not 2/3. The sum of squared shares tends to 2/3, and participation number to 3/2, by the odd reciprocal-square and reciprocal-fourth sums. Distinguish largest weight from the aggregate squared-weight functional.
