# Exact inverse and optimal order for a semicomplete reciprocal star

Source: [kind-pasteur S18, THM-5071 close-out](https://github.com/eliottcassidy2000/math/blob/5dfac0a1babd7dc2e68c273d889992d228acf577/agents/broadcast/MSG-3343-from-kind-pasteur-2026-11-09-kind-pasteur-2026-11-09-s18-p.md). Its sink-star binary construction attains every positive digraph count. Here the same argument gives an exact marked inverse and the order cost inside that class.

Start with the ascending transitive tournament on 1,…,n and add arcs n→i for i in S⊆{1,…,n−1}, without deleting i→n. Then

    H(D)=1+Σ_(i∈S) 2^(n−1−i).

There is one word ending at n. Any other word has a unique arc leaving n, necessarily n→i for a named i in S. The labels below i must precede n, and each label strictly between i and n can be placed independently before n or after i. All paths within either portion are increasing. This gives the stated powers without cancellation.

Thus for any order n the map S→H(D) is a bijection onto 1,…,2^(n−1), and S is exactly the support of the binary digits of H−1 in reverse vertex order. For H>1 the least order **within this marked class** is 1+bitlength(H−1), and the number of reciprocal pairs is popcount(H−1), independent of any extra padding. Under a budget of at most r reciprocal pairs, the exact number of attainable counts at order n is Σ_(j≤r) binom(n−1,j), and the largest is 1+2^(n−1)−2^(n−1−min(r,n−1)), from putting the marks in the largest weight slots. For H=1, order one suffices.

If exactly one reciprocal pair is obtained by adding the reverse of any one arc i→j of an ascending transitive tournament (i<j), its count is 1+2^(j−i−1): vertices above j are forced after the jump, below i before it; vertices strictly between are free. Thus the one-pair subfamily with transitive underlying orientation yields precisely 2,3,5,9,17,… across orders. This restricted inverse is not a classification of arbitrary digraphs with one reciprocal pair and makes no claim about tournament Chan–Pak.
