def merge(links, rechts):
    ergebnis = []
    i = j = 0
    while i < len(links) and j < len(rechts):
        if links[i] <= rechts[j]:
            ergebnis.append(links[i])
            i += 1
        else:
            ergebnis.append(rechts[j])
            j += 1
    ergebnis += links[i:]      # Rest anhängen (eine der beiden ist leer)
    ergebnis += rechts[j:]
    return ergebnis

def mergesort(liste):
    if len(liste) <= 1:
        return liste
    mitte = len(liste) // 2
    links = mergesort(liste[:mitte])
    rechts = mergesort(liste[mitte:])
    return merge(links, rechts)

print(merge([1, 4, 8], [2, 3, 9]))
print(mergesort([5, 2, 9, 1, 7, 3, 5]))
