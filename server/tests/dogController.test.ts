import { describe, test, expect, vi, beforeEach } from "vitest";
import { getDogImage } from "../controllers/dogController";
import * as dogService from "../services/dogService";

describe("dogController.getDogImage", () => {

  //reset mocks before each test
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should return success true and mocked dog data", async () => {
    
    //mocked res returned by the service
    const mockedDogData = {
      imageUrl: "https://images.dog.ceo/breeds/husky/n02110185_1469.jpg",
      status: "success"
    };

    //mock the service function
    vi.spyOn(dogService, "getRandomDogImage")
      .mockResolvedValueOnce(mockedDogData);

    //mock Express response object
    const jsonMock = vi.fn();
    const statusMock = vi.fn().mockReturnThis();

    const res = {
      json: jsonMock,
      status: statusMock
    } as any;

    //call controller
    await getDogImage({} as any, res);

    //verify service was called
    expect(dogService.getRandomDogImage).toHaveBeenCalledOnce();

    //verify json res
    expect(jsonMock).toHaveBeenCalledWith({
      success: true,
      data: mockedDogData
    });

    //ensure status was not set
    expect(statusMock).not.toHaveBeenCalled();
  });
});
