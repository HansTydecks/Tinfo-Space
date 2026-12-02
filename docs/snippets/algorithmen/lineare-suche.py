zahlen = [7, 3, 9, 42, 1, 18]
gesucht = 42

position = -1
for i in range(len(zahlen)):
    if zahlen[i] == gesucht:
        position = i
        break

if position == -1:
    print("nicht gefunden")
else:
    print("gefunden an Position", position)
