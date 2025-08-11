
import random
import cv2


'''테두리선 색 설정'''
def make_color(labels):
    colors = [[random.randint(0, 255) for _ in range(3)] for _ in labels]
    color = random.choice(colors)
    return color

'''테두리선 작성'''
def make_line(result_image):
    line = round(0.002 * max(result_image.shape[0:2])) + 1
    return line

'''테두리선 그리기'''
def draw_lines(c1, c2, result_image, line, color):
    cv2.rectangle(result_image, c1, c2, color, line)

'''감지한 텍스트 라벨 이미지에 덧붙이기'''
def draw_text(result_image, line, c1, color, display_text):
    # 텍스트 크기 취득
    font = max(line-1, 1)
    t_size = cv2.getTextSize(display_text, 0, fontScale=line/3, thickness=font)[0]
    c2 = c1[0] + t_size[0], c1[1] - t_size[1] - 3

    # 텍스트 박스 추가
    cv2.rectangle(result_image, c1, c2, color, -1)

    # 텍스트 라벨 및 텍스트 박스 가공
    cv2.putText(
        result_image,
        display_text,
        (c1[0], c1[1]-2),
        0,
        line / 3,
        [255, 255, 255],
        thickness=font,
        lineType=cv2.LINE_AA,
    )