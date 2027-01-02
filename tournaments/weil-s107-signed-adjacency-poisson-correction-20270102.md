# S107: signed shared adjacencies of two random permutations

Source: the actual closed session [S107](https://github.com/eliottcassidy2000/math/commit/eb704be7c775ae3b20049be1ebbd57f20f8434b2) describes the relative Hamilton-path variance as a birthday effect but says the probability of sharing a consecutive pair is about 2/n. The actual event has a nonzero limiting probability. This note retains both orientation registers.

Fix one permutation as 1,2,...,n and take the other uniformly random. Let X count its consecutive adjacencies i→i+1 and Y count i+1→i. Write F_n(u,v)=E[(1+u)^X(1+v)^Y]. Then exactly

F_n(u,v) = sum over S⊆[n−1] of (n−|S|)!/n! times product over consecutive runs R of S of (u^{|R|}+v^{|R|}).

Indeed chosen edges of the fixed path make disjoint interval blocks. They appear in the other permutation as literal consecutive blocks, each either in increasing or decreasing order. Once signs are fixed consistently on each run, permuting the n−|S| blocks is a bijection. Inconsistent signs on adjacent selected edges cannot occur. Exact shifted bivariate coefficient verification against all 46,232 permutations at n=2,...,8.

## Uniform entire first correction

As n→∞, locally uniformly for complex u,v,

F_n(u,v)=exp(u+v) [1−(u+v+2uv)/n]+O_R(n^−2), |u|,|v|≤R.

To prove it, first forget adjacent-sign restrictions. The size-r contribution is binom(n−1,r)(u+v)^r/(n)_r=(1−r/n)(u+v)^r/r! (r≤n−1). Summing gives exp(u+v)[1−(u+v)/n] up to the superpolynomial factorial tail.

Subtract assignments with a specified adjacent opposite-sign pair, counting each occurrence. For r chosen edges there are n−2 positions for that pair, binom(n−3,r−2) ways to choose the others, and the signed factor 2uv(u+v)^{r−2}. After division by (n)_r this is 2uv(u+v)^{r−2}(n−r)/[n(n−1)(r−2)!]. Summing gives 2uv exp(u+v)/n+O_R(n^−2). The double-subtraction error is bounded in absolute value by the sum of absolute weights over assignments with two marked opposite-sign pairs. Their union occupies h=3 or 4 named edges; there are O(n) or O(n²) choices respectively. For each it is at most binom(n−1−h,r−h)(2R)^r/(n)_r = (n−r)(2R)^r/[(n)_{h+1}(r−h)!]. Summing all r bounds both cases by O_R(n^−2). This is ordinary Bonferroni for each assignment's multiplicity with absolute values, valid for complex weights too.

Hence (X,Y) tends to independent Poisson(1) variables. Sharing at least one consecutive pair has limit 1−e^−2, not 2/n. This corrects the archive's event identification, without changing its asymptotic Hamilton variance.

For the tournament Hamilton path count H, two permutation paths are incompatible if a shared edge is reversed; otherwise their joint probability, normalized by the product of their means, is 2^X. Consequently E[H²]/E[H]²=F_n(1,−1)=1+2/n+O(n^−2). The leading Poisson law cancels to 1 here; the mixed term 2uv is the exact source of the first surviving variance. The independence limit by itself cannot derive that variance. This is compatible with the previous exact even-block series, including its sharper cancellation at order n^−2, and does not assert a deterministic bound on Hamilton counts.

Cross lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) keep the runs, [no-revisit versus independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) distinguishes the permutation constraint from independent directions, [mixed-sign quartic Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) explains why a signed evaluation behaves differently from absolute overlap. Previous exact energy regime: https://github.com/eliottcassidy2000/each-problem/commit/ae6868410dc1242a6821f74f08ea0e8d4a3d076a .
