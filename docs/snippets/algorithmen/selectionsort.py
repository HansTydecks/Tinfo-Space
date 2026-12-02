def selectionsort(liste):
    n = len(liste)
    for start in range(n - 1):
        min_index = start
        for i in range(start + 1, n):
            if liste[i] < liste[min_index]:
                min_index = i
        liste[start], liste[min_index] = liste[min_index], liste[start]
    return liste

print(selectionsort([5, 2, 9, 1, 7, 3]))
