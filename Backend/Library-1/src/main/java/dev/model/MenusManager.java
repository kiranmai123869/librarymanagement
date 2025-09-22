package dev.model;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;

import dev.repository.MenusRepository;
import dev.repository.UsersRepository;

@Service
public class MenusManager {
	
	@Autowired
	MenusRepository MR;
	@Autowired
	JWTManager JWT;
	@Autowired
	UsersRepository UR;
	
	Gson gson = new GsonBuilder().create();

	public String getMenus() {
	    List<String> menulist = new ArrayList<>();
	    for (Menus M : MR.findAll()) {
	        menulist.add(gson.toJson(M));
	    }
	    return menulist.toString();
	}

	public String getMenusByRole(String token) {
	    String email = JWT.validateToken(token);
	    if (email.equals("401"))
	        return "401::Invalid Token";
	    
	    Users U = UR.findById(email).get();
	    List<Menus> menuList = MR.findByRole(U.getRole());
	    
	    return gson.toJson(menuList);
	}
}
