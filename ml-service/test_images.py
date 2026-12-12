from model import predict

images = [
    "real_test.png",
    "real_2.jpg",
    "real_3.jpg",
    "real_4.jpg",
    "real_5.jpg",
    "real_6.jpg",
]

for image in images:
    print(f"\nTesting: {image}")

    try:
        result = predict(image)
        print(result)
    except Exception as error:
        print(f"Error: {error}")
