import { describe, expect, test, vi } from "vitest";
import { getRandomDogImage } from "../services/dogService";

describe('dogService.getRandomDogImage', () => {

  //positive test mock
  test('Return image with valid request', async () => {
    //mock successful res for this test
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: vi.fn().mockResolvedValue({
        message: "https://images.dog.ceo/breeds/terrier-welsh/lucky.jpg",
        status: "success"
      })
    });

    const result = await getRandomDogImage();
    expect(result.imageUrl).toBe("https://images.dog.ceo/breeds/terrier-welsh/lucky.jpg");
    expect(result.status).toBe("success");
    expect(fetch).toHaveBeenCalledOnce();
  });

  //neg Test mock
  test('should throw error when API call fails with status 500', async () => {
    //mock failed res for this test
    global.fetch = vi.fn().mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: 'Internal Server Error',
      json: vi.fn().mockResolvedValue({
        message: "Internal Server Error",
        status: "fail"
      })
    });

    //expecting the function to throw an error
    await expect(getRandomDogImage()).rejects.toThrowError(
      "Dog API returned status 500"
    );

    //verify that fetch was called once
    expect(fetch).toHaveBeenCalledOnce();
  });
});
